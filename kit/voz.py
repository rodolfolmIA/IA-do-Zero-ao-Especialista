# Narração das videoaulas com Kokoro (vozes sintéticas em português do Brasil).
#   python voz.py <pasta-modelos> <pasta-audio> [fatia] [de]   grava a narração. SO=id1,id2 limita aos vídeos citados
#   python voz.py fonemas "frase"                              mostra como a frase é lida (para criar regra em pronuncia.json)
# Os modelos estão em github.com/thewh1teagle/kokoro-onnx, release model-files-v1.0 (kokoro-v1.0.onnx e voices-v1.0.bin).
# Nome, voz e ritmo de quem fala vêm de ../marca.js. Uma cena pode trocar de voz (v, em roteiros.js). Pronúncia vem de pronuncia.json. base.js junta tudo.
# Vídeo de papel (papel:1 em roteiros.js): cada cena é falada de uma vez, em até três tomadas, e as pausas mudam conforme o sentido.
#   OUVE=<pasta do reconhecedor Whisper> escolhe a tomada mais clara. Sem ele, fica a primeira. ouve.py mede o resultado.
import sys,json,re,os,hashlib,subprocess
aqui=os.path.dirname(os.path.abspath(__file__))
CORTE=re.compile(r"([ .,:;!?…—()]+)")
if len(sys.argv)>2 and sys.argv[1]=="fonemas":
    from kokoro_onnx.tokenizer import Tokenizer
    f=json.loads(subprocess.check_output(["node","-e","const b=require('./base.js'),t=b.falado(process.argv[1],1);process.stdout.write(JSON.stringify({t,s:b.sons(t,1)}))",sys.argv[2]],cwd=aqui))
    p=Tokenizer().phonemize(f["t"],"pt-br"); s=dict(f["s"])
    print("lido como:",f["t"]); print("fonemas:  ",p); print("corrigido:","".join(s.get(w,w) for w in CORTE.split(p))); sys.exit()
B=json.loads(subprocess.check_output(["node","base.js","voz"],cwd=aqui)); R,P,PP=B["videos"],B["pausa"],B["papel"]
import numpy as np,soundfile as sf,onnxruntime as rt
from kokoro_onnx import Kokoro
mod,out=sys.argv[1],sys.argv[2]; fatia,de=(int(x) for x in (sys.argv[3:5] or (0,1))); os.makedirs(out,exist_ok=True)
# divide os núcleos do computador entre as fatias: sem isso, elas disputam o processador e tudo demora o dobro
o=rt.SessionOptions(); o.intra_op_num_threads=max(1,(os.cpu_count() or 1)//de)
k=Kokoro.from_session(rt.InferenceSession(mod+"/kokoro-v1.0.onnx",o,providers=["CPUExecutionProvider"]),mod+"/voices-v1.0.bin")
def fon(f):
    s=dict(f["s"]); return "".join(s.get(w,w) for w in CORTE.split(k.tokenizer.phonemize(f["t"],"pt-br")))
SR=24000; sil=lambda s:np.zeros(int(s*SR),dtype=np.float32)
so=os.environ.get("SO"); ids=[i for i in R if not so or i in so.split(",")]
if so and len(ids)!=len(so.split(",")): sys.exit("Vídeo que não existe em roteiros.js: "+", ".join(set(so.split(","))-set(ids)))
def grava(x,voz,vel):                # guarda cada gravação pelo resumo do que foi pedido: rodar de novo não grava de novo
    h=out+"/f_"+hashlib.md5((voz+str(vel)+x).encode()).hexdigest()+".wav"
    if not os.path.exists(h):
        a,_=k.create(x,voice=voz,speed=vel,lang="pt-br",is_phonemes=True); sf.write(h+f".{fatia}.wav",a,SR); os.replace(h+f".{fatia}.wav",h)
    grava.ficha=h[:-4]+".txt"; return sf.read(h,dtype="float32")[0]
# força média da fala, sem contar o silêncio
def forca(l):
    a=np.concatenate(l); n=SR//50; e=np.sqrt(np.mean(a[:len(a)//n*n].reshape(-1,n)**2,axis=1)); return float(np.sqrt(np.mean(e[e>.1*e.max()]**2)))
def iguala(au,vs):                   # em dupla ("vs"), cada cena tem a sua voz, e as duas saem com a mesma força
    junta=lambda c:np.concatenate(c) if isinstance(c,list) else c
    nv={z:forca([junta(c) for c,q in zip(au,vs) if q[0]==z]) for z in {q[0] for q in vs}}; meio=float(np.exp(np.mean(np.log(list(nv.values())))))
    return [np.float32(meio/nv[q[0]]) for q in vs]
def boca(a):                         # volume a cada décimo de segundo: move a boca de quem apresenta
    n=SR//10; e=np.array([np.sqrt(np.mean(a[x:x+n]**2)) for x in range(0,len(a),n)]); m=np.percentile(e[e>.005],85); return [0 if x<.22*m else 1 if x<.7*m else 2 for x in e]

# ---- vídeo de papel: a cena inteira de uma vez
def env(a,n=240):
    m=len(a)//n; return np.sqrt(np.mean(a[:m*n].reshape(-1,n)**2,axis=1)+1e-12)
def vazios(a,minimo=6):              # trechos sem fala: [início, fim] em amostras
    e=env(a); q=e<.035*np.percentile(e,95); r=[]; i=None
    for j,x in enumerate(list(q)+[False]):
        if x and i is None: i=j
        if not x and i is not None:
            if j-i>=minimo: r.append((i*240,j*240))
            i=None
    return r
peso=lambda x:len(re.sub(r"[ˈˌ ]","",x))+.8*x.count(",")
def fins_das_frases(a,F):            # escolhe os vazios que deixam cada frase com a duração esperada, com preferência pelos mais longos
    n1=len(F)-1
    if not n1: return [],0.
    tam=[peso(x) for x in F]; vz=vazios(a[:len(a)-1500]); rit=(len(a)/SR-.28*n1)/sum(tam); esp=[x*rit for x in tam]; m=[{} for _ in F]; m[0]={-1:(0.,None)}; fimde=lambda v:0 if v<0 else vz[v][1]
    for j in range(n1):
        for v in range(len(vz)):
            op=[(c0+(((vz[v][0]-fimde(u))/SR-esp[j])/(esp[j]+.25))**2*2-1.5*min(.5,(vz[v][1]-vz[v][0])/SR),u) for u,(c0,_) in m[j].items() if u<v and vz[v][0]-fimde(u)>2400]
            if op: m[j+1][v]=min(op)
    if not m[n1]: return None,99.
    fecha=lambda v:m[n1][v][0]+(((len(a)-vz[v][1])/SR-esp[-1])/(esp[-1]+.25))**2*2
    v=min(m[n1],key=fecha); custo=fecha(v); fins=[]
    for j in range(n1,0,-1): fins.insert(0,vz[v]); v=m[j][v][1]
    return fins,custo
def tom(a,lo,hi):                    # altura da voz (Hz) a cada 10 ms, onde há som com voz
    w,h=int(.04*SR),int(.01*SR); r=[]
    for i in range(0,len(a)-w,h):
        x=a[i:i+w]*np.hanning(w); x=x-x.mean(); f=np.fft.rfft(x,2*w); c=np.fft.irfft(f*np.conj(f))[:w]
        l0,l1=int(SR/hi),int(SR/lo); j=l0+int(np.argmax(c[l0:l1])); r.append(SR/j if c[0]>1e-3 and c[j]>.5*c[0] else 0)
    return np.array(r)
def sobe(a,masc):                    # pergunta de sim ou não termina com a voz subindo: quanto subiu, em semitons
    p=tom(a[-int(1.1*SR):],70 if masc else 130,260 if masc else 420); v=p[p>0]
    return 0. if len(v)<12 else float(12*np.log2(np.percentile(v[-14:],80)/np.median(v[:-14] if len(v)>24 else v)))
QUE=re.compile(r"^(e |então, |agora, )?(o que|que|qual|quais|quem|quando|quanto|quantas|quantos|como|onde|por que|e o |e onde|e do que|e qual|o perigo)",re.I)
from ouve import lim,troca,reconhecedor
ouvido=reconhecedor(os.environ["OUVE"],max(1,(os.cpu_count() or 1)//de)) if os.environ.get("OUVE") else None
def ouve(a,ficha):                   # o que o reconhecedor entendeu. Fica guardado ao lado da gravação
    if not os.path.exists(ficha): open(ficha,"w").write(ouvido(a,SR))
    return open(ficha).read()
def erros(a,texto,ficha): return troca(lim(texto),lim(ouve(a,ficha))) if ouvido else 0 # palavras que o reconhecedor entendeu diferente
FOLGA=.25                            # acima disto, a divisão das frases não é de confiança: o trecho é gravado em dois
def tomada(F,f,voz,vel):             # um trecho da cena: grava as tomadas e fica com a melhor. Devolve uma lista de (nota, som, fins, ritmo, frases)
    masc=voz[1]=="m"; melhor=None
    for z in PP["tomadas"] if ouvido else PP["tomadas"][:1]:
        a=grava(" ".join(F),voz,round(vel*PP["ritmo"]*z,4)); ficha=grava.ficha; e=env(a); vivo=np.where(e>.03*np.percentile(e,95))[0]; a=a[max(0,vivo[0]*240-720):min(len(a),vivo[-1]*240+1900)].copy()
        n=min(200,len(a)//4); a[:n]*=np.linspace(0,1,n,dtype=np.float32); a[-1200:]*=np.linspace(1,0,1200,dtype=np.float32)
        fins,custo=fins_das_frases(a,F)
        if fins is None or custo>FOLGA: continue
        nota=1.0*erros(a," ".join(f),ficha)+4*abs(1-z); p0=0
        for j,x in enumerate(f):
            a1=fins[j][0] if j<len(fins) else len(a)-1200
            if x.endswith("?") and not QUE.match(x): nota+=.25*max(0,2.5-sobe(a[p0:a1],masc))
            if j<len(fins): p0=fins[j][1]
        if melhor is None or nota<melhor[0]: melhor=(nota,a,fins,z,len(F))
        if nota<.3: break            # tomada limpa: não precisa de outra
    if melhor: return [melhor]
    if len(F)==1: sys.exit("Não consegui gravar: "+f[0])
    m=min(range(1,len(F)),key=lambda i:(abs(sum(map(len,F[:i]))-sum(map(len,F[i:]))),i)) # sem vazio onde a frase termina: divide o trecho no meio e grava cada parte
    return tomada(F[:m],f[:m],voz,vel)+tomada(F[m:],f[m:],voz,vel)
def grupos(F):                       # trecho longo cansa a voz: divide a cena em pedaços, sempre no fim de uma frase
    g=[[0]]
    for i in range(1,len(F)):
        if sum(len(F[j]) for j in g[-1])+len(F[i])>PP["trecho"]: g.append([])
        g[-1].append(i)
    return g
def liga(a,b,n=160):                 # emenda com transição suave de 7 ms
    if len(a)<n or len(b)<n: return np.concatenate([a,b])
    w=np.linspace(0,1,n,dtype=np.float32); return np.concatenate([a[:-n],a[-n:]*(1-w)+b[:n]*w,b[n:]])
def palavras(frase,fo,trecho,b0,b1): # hora de cada palavra: o tempo segue o tamanho dos sons, e as vírgulas ficam com os vazios de verdade
    ws=frase.split(); fo=[x for x in (fo+" ").split(" ") if x]; pe=[len(re.sub(r"[ˈˌ.,?!:;]","",x))+1.2 for x in fo] if len(fo)==len(ws) else [len(w)+1.5 for w in ws]
    pe=np.array(pe,float); vir=[i for i,w in enumerate(ws[:-1]) if w[-1] in ",:;"]; vz=vazios(trecho,4); r=[]; ancora=[]; soma=np.concatenate([[0],np.cumsum(pe)]); viva=(b1-b0)-sum((y-x)/SR for x,y in vz if y-x>1400)
    u=-1
    for i in vir:                    # cada vírgula procura o vazio mais perto da hora esperada
        esp=soma[i+1]/soma[-1]*viva; c=[]
        for n,(x,y) in enumerate(vz):
            antes=sum((q-p)/SR for p,q in vz[:n] if q-p>1400)
            if n>u: c.append((abs(x/SR-antes-esp)-.5*min(.3,(y-x)/SR),n))
        if c and min(c)[0]<.32: u=min(c)[1]; ancora.append((i,b0+vz[u][0]/SR,b0+vz[u][1]/SR))
    p0,t0=0,b0
    for i,x,y in ancora+[(len(ws)-1,b1,b1)]:
        ac=np.concatenate([[0],np.cumsum(pe[p0:i+1])])/pe[p0:i+1].sum()*(x-t0)+t0; r+=[[ws[p0+q],round(float(ac[q]),3),round(float(ac[q+1]),3)] for q in range(i+1-p0)]; p0,t0=i+1,y
    return r
rng=np.random.default_rng(7)
def sala(n):                         # som de sala: ruído suave e bem baixo, para o silêncio não ficar morto
    b=np.cumsum(rng.standard_normal(n+4000)); b=b-np.convolve(b,np.ones(400)/400,"same"); b=b[2000:2000+n]; return (b/np.sqrt(np.mean(b**2))*10**(-61/20)).astype(np.float32)
FILTRO="highpass=f=65,equalizer=f=190:t=q:w=1:g=1.6,equalizer=f=3100:t=q:w=1.4:g=-1.2,equalizer=f=7200:t=q:w=1.1:g=-2.6,acompressor=threshold=-21dB:ratio=2.1:attack=14:release=190:makeup=1.4,aecho=0.9:0.55:17|29:0.05|0.035"
def papel(id,v):
    vs=v.get("vs") or [[v["voz"],v["vel"]]]*len(v["c"]); pronto=[]; notas=[]
    for ci,c in enumerate(v["c"]):
        F=[fon(f).strip() for f in c]; T=v["f"][ci]; novo=np.zeros(0,dtype=np.float32); fr=[]
        def respira(j): return PP["pausa"].get(T[j][-1],.3)*(1+.18*np.sin(7*ci+3*j))
        j0=0
        for nt,a,fins,z,quantas in [x for g in grupos(F) for x in tomada([F[j] for j in g],[T[j] for j in g],*vs[ci])]:
            notas.append((round(nt,2),z,quantas)); p0=0; g=range(j0,j0+quantas); j0+=quantas
            for n,j in enumerate(g):
                a1=fins[n][0] if n<len(fins) else len(a); trecho=a[p0:a1]
                if j:                # a pausa começa com o resto de som que estava ali, e some aos poucos
                    q=sil(respira(j-1)); real=a[fins[n-1][0]:fins[n-1][1]] if n else np.zeros(0,dtype=np.float32); m=min(len(real),len(q)); q[:m]=real[:m]*np.linspace(1,.2,m,dtype=np.float32) if m else 0; novo=liga(liga(novo,q),trecho)
                else: novo=trecho.copy()
                fr.append([len(novo)-len(trecho),len(novo)]); p0=fins[n][1] if n<len(fins) else 0
        pronto.append((novo,fr,F,T))
    if "vs" in v: pronto=[(a*g,*x) for (a,*x),g in zip(pronto,iguala([p[0] for p in pronto],vs))]
    som=[]; t=0.; cenas=[]
    def poe(a):
        nonlocal t; som.append(a); t+=len(a)/SR
    for ci,(a,fr,F,T) in enumerate(pronto):
        ini=t; poe(sil(PP["antes"] if ci else PP["abre"])); b=t; pal=[]
        for (x,y),fo,f in zip(fr,F,T): pal+=palavras(f,fo,a[x:y],b+x/SR,b+y/SR)
        poe(a); poe(sil(PP["depois"]+.1*(ci%3))); cenas.append({"ini":round(ini,3),"fim":round(t,3),"f":[[round(b+x/SR,3),round(b+y/SR,3)] for x,y in fr],"p":pal})
    poe(sil(PP["fim"])); a=np.concatenate(som); a=a/np.max(np.abs(a))*.8; a=a+sala(len(a)); cru=f"{out}/{id}.cru.wav"; sf.write(cru,a,SR)
    m=subprocess.run(["ffmpeg","-hide_banner","-i",cru,"-af",FILTRO+",loudnorm=I=-16:TP=-1.5:LRA=9:print_format=json","-f","null","-"],capture_output=True,text=True).stderr; j=json.loads(m[m.rindex("{"):])
    subprocess.check_call(["ffmpeg","-v","error","-y","-i",cru,"-af",FILTRO+f",loudnorm=I=-16:TP=-1.5:LRA=9:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}:linear=true,aresample=44100",f"{out}/{id}.wav"]); os.remove(cru)
    json.dump({"dur":round(t,3),"cenas":cenas,"boca":boca(a),"selo":v["selo"]},open(f"{out}/{id}.json","w"),ensure_ascii=False); print(id,round(t,1),"s","tomadas",notas,flush=True)

for id in ids[fatia::de]:
    v=R[id]
    if v.get("papel"): papel(id,v); continue
    som=[]; t=0.; cenas=[]
    def poe(a):
        global t; som.append(a); t+=len(a)/SR
    vs=v.get("vs") or [[v["voz"],v["vel"]]]*len(v["c"]); au=[[grava(fon(f),*q) for f in c] for c,q in zip(v["c"],vs)]
    if "vs" in v: au=[[a*g for a in c] for c,g in zip(au,iguala(au,vs))]
    for c in au:
        ini=t; poe(sil(P["antes"])); fr=[]
        for a in c:
            a0=t; poe(a); fr.append([round(a0,3),round(t,3)]); poe(sil(P["frase"]))
        poe(sil(P["depois"])); cenas.append({"ini":round(ini,3),"fim":round(t,3),"f":fr})
    poe(sil(P["fim"])); a=np.concatenate(som); sf.write(f"{out}/{id}.wav",a,SR)
    json.dump({"dur":round(t,3),"cenas":cenas,"boca":boca(a),"selo":v["selo"]},open(f"{out}/{id}.json","w"))
    print(id,round(t,1),flush=True)
