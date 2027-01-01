// A reforma da cozinha: os papéis voam até alguém pôr tudo em uma gaveta com nome.
{const coz=()=>O.cozinha('#e3d3b4','#efe3cb'),chao=(y=574)=>O.madeira(y),esc=()=>fundo(C.pet,pontos('#1a434b',-60,-60,44,32,21,8)),
 planta=(w=210,h=170)=>peca(corta(w,h,5,1.600),C.azu,`<path d="M22 24H${w-22}V${h-24}H22ZM${Math.round(w*.55)} 24V${h-70}M22 ${Math.round(h*.55)}H${Math.round(w*.34)}" fill="none" stroke="${C.pap}" stroke-width="6"/><path d="M${Math.round(w*.55)} ${h-24}a44 44 0 0 1 44-44" fill="none" stroke="${C.pap}" stroke-width="4" stroke-dasharray="7 7"/>`,0),
 orc=(sd,x='')=>O.folha(150,200,{linhas:5,y0:70,passo:26,sd,m:20,x:`<path d="M20 36h74" stroke="${C.ver}" stroke-width="10" stroke-linecap="round"/>`+x}),foto=(c,sd)=>peca(corta(130,136,sd,1.300),C.pap,`<path d="M12 12H118V98H12Z" fill="${c}"/><path d="M24 98V62H62V98M70 98V40H106V98" fill="${C.pet}" fill-opacity=".6"/>`,0),
 tudo=n=>(n>0?em(38,24,planta(150,140),-5):'')+(n>1?[0,1,2].map(i=>em(158+i*44,-20+i*9,em(0,0,orc(i+4),0,.86),[-4,1,6][i])).join(''):'')+(n>2?em(330,26,foto(C.ros,4),-6,.9)+em(352,50,foto(C.ceu,6),7,.9):''),
 JO={pele:'#e6b08a',cabelo:'#3a2115',tipo:'curto',roupa:C.fol};
CENAS['projetos-exemplo']=[
// 1. papéis voando pela cozinha
(t,s)=>{const L=s.d,h=[s.q('orçamento')-.4,s.q('medidas')-.35,s.q('prazos')-.4,s.q('conversa')-.35],b=s.q('Caso')-.4,X=[[150,90],[420,70],[170,300],[400,270]],cor=[C.am,C.pap,C.ros,C.ceu];
  return voo(t,[640,344,1.080],[h[1],640,344,1.030,1.500])(coz()+chao()
   +bota(t,{x:640,y:156,w:620,h:430,t0:s.c+.02,de:'dir',dur:.36,sd:4},()=>em(0,0,O.armario({alto:1,baixo:1,bancada:0,cor:'#a9cfae'}),0,1.020))
   +(t>b?bota(t,{x:120,y:300,w:470,h:310,t0:b,de:'baixo',dur:.34,sd:5},()=>em(0,0,O.gaveta('projeto',(t>b+1?tudo(3):''),C.mad,46),0,.980)):'')
   +L.map((x,i)=>{if(t<h[i])return'';const k=b+.3+i*.16,fl=()=>O.bilhete(x,240,150,cor[i],{z:46,g:-1}),[x0,y0]=X[i],w=Math.sin(t*1.700+i*1.700);return t<k?bota(t,{x:x0+w*14,y:y0+Math.cos(t*1.300+i)*12,w:240,h:150,g:w*5,t0:h[i],de:['esq','cima','esq','baixo'][i],dur:.34,sd:i+3},fl):salta(t,k,.5,[x0+w*14,y0],[250,350],90,fl,{som:'papel',fica:0,z:.4})}).join(''))},
// 2. o nome e os arquivos
(t,s)=>{const[nm,pl,o3,ft]=s.d,a=s.q('nome')-.35,h=[s.q('planta')-.5,s.q('três')-.35,s.q('fotos')-.5],n=h.filter(x=>t>x+.42).length;
  return voo(t,[640,360,1.150],[h[0],640,344,1.050,1.200])(coz()+chao(560)
   +bota(t,{x:336,y:180,w:610,h:410,t0:s.c+.02,de:'baixo',dur:.36,sd:4},()=>em(0,0,O.gaveta(t>a?nm:'',tudo(n),C.mad,36),0,1.320))+(t>a&&t<a+.8?O.brilho(t,[[420,470,20],[860,480,24]]):'')
   +[[h[0],[60,96],[400,216],()=>planta()],[h[1],[540,-240],[560,170],()=>[0,1,2].map(i=>em(i*52,0,orc(i+4),i*5-5)).join('')],[h[2],[1090,110],[790,220],()=>foto(C.ros,4)+em(40,30,foto(C.ceu,6),8)]].map(([h0,p0,p1,f],i)=>t>h0&&t<h0+.44?salta(t,h0,.42,p0,p1,120,f,{som:'papel',fica:0}):'').join('')
   +[[pl,h[0],C.ceu,160,-3],[o3,h[1],C.am,640,2],[ft,h[2],C.ros,1110,3]].map(([x,h0,c,cx,g])=>t>h0+.15?poeTira(t,h0+.15,x,54,cx,[66,66,66][0],g,'cima',{cor:c}):'').join(''))},
// 3. um teto de verdade
(t,s)=>{const[te,mar]=s.d,a=s.q('teto')-.35,b=s.q('pronto')-.5,c=s.q('março')-.35,n=Math.floor(9*lim((t-a-.5)/1.300));
  return voo(t,[500,344,1.100],[b,660,344,1.040,.9])(coz()+chao(584)
   +(t>a?bota(t,{x:60,y:150,w:640,h:60,t0:a,de:'cima',dur:.3,sd:4},()=>recorta(`<path d="M0 0H640V44H0Z" fill="${C.mad}"/>`)+`<path d="M20 14H620M40 30H590" stroke="${C.mae}" stroke-width="4"/>`)+poeTira(t,a+.15,te,70,380,62,-1.500,'cima',{cor:C.tom,tin:C.pap}):poeTira(t,s.q('instruções')-.4,'instruções',84,500,240,-2,'perto',{cor:C.ceu,t1:a-.05,para:'baixo'}))
   +(t>a+.5?lista(n,i=>em(226+(i%2)*18,514-i*34,em(0,0,peca(corta(290,52,i%4+2,1.300),i%2?'#8fc29a':'#a9cfae',`<path d="M10 10H280V42H10Z" fill="none" stroke="${C.pet}" stroke-width="3"/>`+txt('R$',145,38,32,{a:'middle',cor:C.pet}),0)))):'')
   +(t>b?bota(t,{x:800,y:150,w:320,h:350,g:3,t0:b,de:'dir',dur:.36,sd:6},()=>em(0,0,O.calendario('mar',C.ver,50),0,2.400)):'')+(t>c+.3?certo(t,c+.3,1100,440,70,{esp:26}):'')+(t>c?poeTira(t,c,mar,56,950,516,-2,'baixo',{cor:C.am}):''))},
// 4. uma linha de pergunta, e a pegadinha
(t,s)=>{const[pg,cn,vl,cb,al,mb,bf]=s.d,a=s.q('pergunta')-.4,b=s.q('teto')-.4,c=s.q('três')-.5,d=s.q('avisa')-.4,e=s.q('barato')-.5,f=s.q('bancada')-.3,g=s.q('fora')-.3;
  return voo(t,[640,300,1.060],[b-.2,640,344,1.040,.8],[d,900,350,1.130,.9],[g-.3,640,344,1.030,.7])(esc()
   +bota(t,{x:100,y:84,w:1080,h:120,t0:s.c+.05,de:'esq',dur:.34,sd:3},()=>O.recado(t,'Você',pg,1080,{z:43,n:Math.floor((t-s.c-.1)/.14)+1}))+(t>s.q('uma')-.2&&t<c?poeTira(t,s.q('uma')-.2,'1 linha',76,640,290,-2,'perto',{cor:C.am,t1:c-.1,para:'baixo'}):'')
   +(t>c?bota(t,{x:110,y:238,w:500,h:340,g:-1,t0:c,de:'baixo',dur:.34,sd:5},()=>peca(corta(490,340,5,2),C.pap,txt(cn,28,64,52)+(t>c+.5?txt(vl,28,128,58,{cor:C.fol}):'')+(t>d?txt(cb,28,180,38,{f:'l'}):'')+em(252,172,O.armario({cor:'#a9cfae'}),0,.370)+(t>c+.9?certo(t,c+.9,430,60,30,{esp:15}):'')))
    +bota(t,{x:670,y:238,w:500,h:340,g:1,t0:c+.25,de:'baixo',dur:.34,sd:6},()=>peca(corta(490,340,6,2),C.pap,txt(al,28,64,52)+(t>e?txt(mb,28,122,46,{f:'l'}):'')+em(252,172,O.armario({bancada:t>f?0:1,cor:'#a9cfae'}),0,.370)+(t>f?em(mist(248,-20,suave(lim((t-f)/.6))),mist(258,300,suave(lim((t-f)/.6))),peca(corta(250,26,3,1),C.mad,'',0),mist(0,-8,lim((t-f)/.6))):''))):'')
   +(t>c+.5&&t<d+.3?poeTira(t,c+.5,'3 lidos',58,640,500,-3,'perto',{cor:C.am,t1:d-.05,para:'baixo'}):'')
   +(t>g?poeTira(t,g,bf,60,920,372,-4,'perto',{cor:C.ver,tin:C.pap}):''))},
// 5. dias depois, com as fontes à vista
(t,s)=>{const[oc,ms,pz,vr]=s.d,a=s.q('outra')-.4,b=s.q('continuo')-.4,c=s.q('mostra')-.3,d=s.q('prazo')-.35,e=s.q('valor')-.35,k=Math.floor(lim((t-s.c-.1)/1)*6);
  return voo(t,[380,330,1.120],[c,650,344,1.030,.9])(coz()+chao(590)
   +bota(t,{x:80,y:96,w:640,h:470,t0:a,de:'esq',dur:.36,sd:4},()=>O.janela(630,460,{barra:C.tom},(t>b?em(24,92,O.recado(t,'Você',ms,560,{z:38,n:Math.floor((t-b)/.13)+1})):'')+(t>c?em(24,282,O.recado(t,'Claude','Entrega até 10 de março. Valor: R$ 23.400.',560,{z:38})):'')))
   +(t<a+.3?em(330,190,bota(t,{x:0,y:0,w:160,h:170,t0:-9,t1:a-.05,para:'dir',sd:2},()=>em(0,0,O.calendario(String(3+k),C.ver,64),0,1.500)+lista(k,i=>{const q=lim((t-s.c-.1-i*.16)/.5);return q<1?em(q*260,-q*120+q*q*420,em(0,0,O.calendario(String(3+i),C.ver,64),0,1.400),q*70):''}))):'')+(t>a?poeTira(t,a+.15,oc,54,300,62,-2,'cima',{cor:C.am}):'')
   +(t>d?bota(t,{x:810,y:110,w:380,h:190,g:3,t0:d,de:'dir',dur:.34,sd:5},()=>O.bilhete(pz,370,170,C.am,{z:58,g:-1}))+risca(t,d+.4,.45,[[824,226],[744,380],[570,476]],{cor:C.ver,esp:9}):'')
   +(t>e?bota(t,{x:830,y:330,w:340,h:240,g:-2,t0:e,de:'dir',dur:.34,sd:6},()=>O.folha(330,230,{linhas:3,y0:112,passo:36,m:30,sd:7,x:txt(vr,28,66,39,{cor:C.ver})}))+risca(t,e+.4,.45,[[840,480],[640,566],[446,548]],{cor:C.fol,esp:9,s:3}):''))},
// 6. dez minutos hoje
(t,s)=>{const[n,ar,li,dz]=s.d,h=[s.q('Nome')-.25,s.q('arquivos')-.35,s.q('limites')-.35],b=s.q('Dez')-.4,c=s.q('economizar')-.5;
  return voo(t,[480,344,1.110],[b,640,344,1.030,.9])(coz()+chao()
   +bota(t,{x:620,y:160,w:620,h:420,t0:s.c+.02,de:'dir',dur:.36,sd:4},()=>em(0,0,O.armario({cor:'#a9cfae'}),0,1.020))
   +[[n,C.am,C.tin],[ar,C.ceu,C.tin],[li,C.tom,C.pap]].map(([x,k,ti],i)=>t>h[i]?poeTira(t,h[i],x,72,[300,330,310][i],76+i*124,[-2,1.500,-1][i],'esq',{cor:k,tin:ti}):'').join('')
   +(t>b?poeTira(t,b,dz,62,310,474,-2,'baixo',{cor:C.tin,tin:C.am}):'')+(t>c?bota(t,{x:770,y:262,w:320,h:330,t0:c,de:'baixo',dur:.38,sd:6},()=>busto('exemplo',t))+O.brilho(t,[[680,190,22],[1180,170,18],[930,120,16]]):''))}];
CENAS['projetos-exemplo'].vira={1:'baixo',2:'dir',3:'dir',4:'esq',5:'baixo'};
CENAS['projetos-exemplo'].capa={cena:0,t:s=>s.fim-.2,fundo:()=>coz()+chao()+em(700,200,O.armario({bancada:0,cor:'#a9cfae'}),0,.920)+em(40,300,O.gaveta('Reforma',tudo(3),C.mad,46),0,.960),x:()=>em(300,46,tira('A reforma cabe',90,C.am,C.tin,4).s,-2)+em(370,176,tira('em uma gaveta',86,C.tom,C.pap,6).s,1.500)};}
