# Papel, lápis e clique, bem baixos, por baixo da voz. gerar.js chama: python sons.py <voz.wav> <sons.json> <saida.wav>
import sys,json,numpy as np,soundfile as sf
a,sr=sf.read(sys.argv[1],dtype="float32"); a=a if a.ndim==1 else a.mean(1); E=json.load(open(sys.argv[2])); g=np.random.default_rng(3); n=sr*30; X=np.fft.rfft(g.standard_normal(n)); f=np.fft.rfftfreq(n,1/sr)
def faixa(lo,hi):                    # ruído só com os tons entre lo e hi
    y=np.fft.irfft(X*np.exp(-(np.log((f+1)/np.sqrt(lo*hi))/np.log(np.sqrt(hi/lo)))**4),n); return y/np.sqrt(np.mean(y**2))
P,L,G=faixa(700,4200),faixa(2600,7500),faixa(80,240); s=np.zeros(len(a)+sr)
def poe(t,x):
    i=int(max(0,t)*sr); s[i:i+len(x)]+=x[:max(0,len(s)-i)]
def corte(b,d): i=g.integers(0,n-int(d*sr)-1); return b[i:i+int(d*sr)].copy()
ult=-1
for e in E:
    t,k,d=e["t"],e["tipo"],e["d"]
    if k=="papel":                   # um recorte pousa na mesa
        if t-ult<.07: continue
        ult=t; m=.15; q=np.linspace(0,1,int(m*sr)); poe(t-.05,corte(P,m)*np.minimum(q*9,1)*np.exp(-q*5.5)*.034*g.uniform(.75,1.1)); q=np.linspace(0,1,int(.07*sr)); poe(t+.01,corte(G,.07)*np.exp(-q*6)*np.minimum(q*20,1)*.05)
    if k=="folha":                   # a página vira
        q=np.linspace(0,1,int(d*sr)); x=corte(P,d)*np.sin(np.pi*q)**1.4*.03; c=(g.random(len(q))<.004)*g.uniform(-1,1,len(q)); poe(t,x+np.convolve(c,np.exp(-np.arange(90)/16),"same")*.03*np.sin(np.pi*q))
    if k=="lapis":                   # o rabisco
        q=np.arange(int(d*sr))/sr; poe(t,corte(L,d)*(.45+.55*np.abs(np.sin(2*np.pi*4.6*q+g.uniform(0,6))))*np.minimum(1,np.minimum(q/.02,(d-q)/.05).clip(0))*.017)
    if k=="clique":                  # botão, foto e tecla
        for z,v in((0,.09),(.055,.06)): q=np.linspace(0,1,int(.022*sr)); poe(t+z,corte(P,.022)*np.exp(-q*7)*v)
s=s[:len(a)]; y=a+s; pk=np.abs(y).max(); y*=min(1,10**(-1.6/20)/pk); sf.write(sys.argv[3],y.astype(np.float32),sr)
