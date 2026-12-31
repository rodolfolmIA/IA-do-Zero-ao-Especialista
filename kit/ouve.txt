# Mede a narração pronta de um vídeo de papel, já com os sons baixinhos. Dentro de kit/, depois de gerar.js:
#   python ouve.py <pasta-audio> [id,id]      seis medidas: ritmo, pausas, silêncio morto, estalos, volume e pico
#   OUVE=<pasta do reconhecedor> python ouve.py ...   confere também, palavra por palavra, o que se entende
# voz.py usa as funções daqui para escolher a melhor tomada.
import sys,os,re,json,subprocess,unicodedata,numpy as np
U="zero um dois tres quatro cinco seis sete oito nove dez onze doze treze quatorze quinze dezesseis dezessete dezoito dezenove".split(); DZ="vinte trinta quarenta cinquenta sessenta setenta oitenta noventa".split(); CE="cento duzentos trezentos quatrocentos quinhentos seiscentos setecentos oitocentos novecentos".split()
def extenso(n):                      # o reconhecedor escreve 480; o roteiro diz quatrocentos e oitenta
    if n<20: return U[n]
    if n<100: return DZ[n//10-2]+(" e "+U[n%10] if n%10 else "")
    if n==100: return "cem"
    if n<1000: return CE[n//100-1]+(" e "+extenso(n%100) if n%100 else "")
    m,r=divmod(n,1000); return ("" if m==1 else extenso(m)+" ")+"mil"+((" e " if r<100 or r%100==0 else " ")+extenso(r) if r else "")
OUVIDO={"opos":"opus","clode":"claude","claud":"claude","cloud":"claude","fabel":"fable","raiku":"haiku","aiku":"haiku","14":"quatorze","ruinhem":"ruim em"} # o que o reconhecedor escreve de outro jeito
def lim(s):                          # texto sem acento, sinal nem algarismo, em uma lista de palavras
    s=re.sub(r"R\$ ?([\d.]+)",r"\1 reais",s); s=s.replace("%"," por cento"); s=re.sub(r"\d+(?:\.\d{3})*",lambda m:" "+extenso(int(m[0].replace(".","")))+" " if len(m[0].replace(".",""))<7 else m[0],s)
    return " ".join(OUVIDO.get(w,w) for w in re.sub(r"[^a-z0-9 ]"," ",unicodedata.normalize("NFD",s.lower()).encode("ascii","ignore").decode()).split()).split()
def troca(x,y):                      # quantas palavras mudam de uma lista para a outra
    D=np.arange(len(y)+1)
    for i,u in enumerate(x):
        n=[i+1]
        for j,w in enumerate(y): n.append(min(D[j]+(u!=w),D[j+1]+1,n[j]+1))
        D=np.array(n)
    return int(D[-1])
def reconhecedor(M,fios=2):
    import sherpa_onnx
    r=sherpa_onnx.OfflineRecognizer.from_whisper(encoder=M+"/small-encoder.int8.onnx",decoder=M+"/small-decoder.int8.onnx",tokens=M+"/small-tokens.txt",language="pt",task="transcribe",num_threads=fios)
    def escreve(a,sr):               # som em qualquer taxa: suaviza e passa para 16 mil amostras por segundo
        k=sr/16000; n=max(1,int(round(k))); b=np.convolve(a,np.ones(n,np.float32)/n,"same") if n>1 else np.convolve(a,np.array([.25,.5,.25],np.float32),"same"); b=np.interp(np.arange(0,len(a)-1,k),np.arange(len(a)),b).astype(np.float32); m=np.zeros(3200,np.float32)
        s=r.create_stream(); s.accept_waveform(16000,np.concatenate([m,b,m])); r.decode_stream(s); return s.result.text
    return escreve
def mede(wav,J,escreve=None):
    import soundfile as sf
    a,sr=sf.read(wav,dtype="float32"); a=a if a.ndim==1 else a.mean(1); ruim=[]; C=J["cenas"]
    n=sum(len(c["p"]) for c in C); ppm=n/(J["dur"]/60); pa=sorted({round(c["f"][i+1][0]-c["f"][i][1],2) for c in C for i in range(len(c["f"])-1)})
    zeros=max((len(m) for m in re.findall("1+","".join("1" if abs(x)<1e-7 else "0" for x in a[::4]))),default=0)*4/sr
    # estalo: energia que aparece por 1 ms no meio do silêncio e some logo depois
    u=sr//1000; e=np.sqrt(np.mean(a[:len(a)//u*u].reshape(-1,u)**2,axis=1)); est=sum(1 for i in range(8,len(e)-8) if e[i]>.012 and e[i]>8*max(e[i-7:i-2].max(),e[i+3:i+8].max()))
    m=subprocess.run(["ffmpeg","-hide_banner","-i",wav,"-af","ebur128=peak=true","-f","null","-"],capture_output=True,text=True).stderr; I=float(re.findall(r"I:\s+(-?[\d.]+) LUFS",m)[-1]); TP=float(re.findall(r"Peak:\s+(-?[\d.]+) dBFS",m)[-1])
    for ok,x in((125<=ppm<=165,"ritmo"),(zeros<=.02,"silêncio morto"),(not est,"estalo"),(len(pa)>=3,"pausas iguais"),(abs(I+16)<=1,"volume"),(TP<=-1,"pico")):
        if not ok: ruim.append(x)
    det=[]
    if escreve:
        for i,c in enumerate(C):
            x,y=lim(" ".join(p[0] for p in c["p"])),lim(escreve(a[int(c["ini"]*sr):int(c["fim"]*sr)],sr)); d=troca(x,y)
            if d: det.append(f"   cena {i+1}: {d} de {len(x)} palavras. Entendeu: {' '.join(y)}")
            if d>max(1,.1*len(x)): ruim.append(f"clareza na cena {i+1}")
    return f"{J['dur']:.1f} s, {ppm:.0f} palavras por minuto, {len(pa)} pausas de {pa[0]} a {pa[-1]} s, silêncio morto {zeros*1000:.0f} ms, {est} estalos, {I} LUFS, pico {TP} dB",ruim,det
if __name__=="__main__":
    au=sys.argv[1]; ids=sys.argv[2].split(",") if len(sys.argv)>2 else sorted(f[:-8] for f in os.listdir(au) if f.endswith(".som.wav")); e=reconhecedor(os.environ["OUVE"]) if os.environ.get("OUVE") else None; mal=0
    for id in ids:
        w=f"{au}/{id}.som.wav"; t,ruim,det=mede(w if os.path.exists(w) else f"{au}/{id}.wav",json.load(open(f"{au}/{id}.json")),e); mal+=bool(ruim); print(id+": "+("OK. " if not ruim else "REVER "+", ".join(ruim)+". ")+t,*det,sep="\n",flush=True)
    sys.exit(1 if mal else 0)
