// Doze comentários em quinze minutos, começando pelo que não pode esperar.
{const dona=(t,o={})=>O.gente({...PADARIA.dona,pisca:pisca(t),...o});
const KX=[['Saúde',C.ver,C.pap],['Reclamação',C.tom,C.pap],['Suspeito',C.mae,C.pap],['Simples',C.fol,C.pap]],VAI=[3,1,3,2,3,0,3,3,2,1,3,3];
const mini=(i,cor=C.pap)=>O.coment('',156,{h:80,sd:i+5,cor,pele:['#b87650','#e6b08a','#6b432c'][i%3],cab:['#2a1a12','#8d8a82','#a8552a'][(i*2)%3]})+`<path d="M84 32H${136-(i*7%3)*8}M84 50H${124-(i*5%3)*9}" stroke="${C.cin}" stroke-width="8" stroke-linecap="round"/>`;
CENAS['instagram-publicar-exemplo']=[
// 1. sexta, seis da tarde
(t,s)=>{const[a,b,c]=s.d,fo=s.q('fornada')-.3,do_=s.q('doze')-.4,dn=s.q('dona')-.3,qu=s.q('quinze')-.3;
  return voo(t,[400,340,1.100],[do_,640,330,1.030,.8],[dn,700,330,1.040,.8])(fundo('#e8946a',pontos('#d9835a',-60,-60,44,32,21,8))+`<path d="M-500 566H1800V900H-500Z" fill="${C.tin}"/>`
   +bota(t,{x:70,y:180,w:360,h:390,t0:s.c+.05,de:'baixo',dur:.42,sd:3},()=>O.padaria())
   +em(592,146,O.relogio(18,54))
   +(t>do_?lista(12,i=>{const k=do_+i*.07;return doze(t)>k?em(466+(i%4)*170,250+Math.floor(i/4)*96,mini(i),(i%3-1)*2,.98):''}):''
   )+(t>dn?bota(t,{x:1000,y:296,w:230,h:280,t0:dn,de:'dir',dur:.36,sd:5},()=>em(0,0,dona(t,{boca:0,olha:-1}),0,.96)):''))
   +poeTira(t,s.c+.12,a,68,300,30,-2,'esq',{cor:C.tin,tin:C.am})+(t>do_?poeTira(t,do_+.5,b,54,890,32,1.500,'dir',{cor:C.am,t1:qu-.05,para:'cima'}):'')+(t>qu?poeTira(t,qu,c,74,850,34,-2,'perto',{cor:C.tom,tin:C.pap}):'')},
// 2. separar os doze
(t,s)=>{const L=s.d,h=[s.q('saúde')-.35,s.q('Duas')-.2,s.q('Dois')-.2,s.q('sete')-.3],n=[0,0,0,0],X=i=>70+i*290;
  const v=VAI.map((k,i)=>[k,h[k]+(n[k]++)*(k===3?.12:.2)]);const cheio=k=>v.filter(([a,b])=>a===k&&t>b+.5).length;
  return voo(t,[640,310,1.080],[h[0],640,330,1.020,.8])(fundo(C.pet,pontos('#285f6a',-60,-60,44,32,21,8))
   +v.map(([k,t0],i)=>{const x=60+(i%6)*196,y=96+Math.floor(i/6)*104;return t<t0?bota(t,{x,y,w:156,h:84,t0:s.c+.04+i*.025,de:'cima',dur:.24,sd:i+3,mudo:i%3>0},()=>mini(i)):t<t0+.55?salta(t,t0,.5,[x,y],[X(k)+60,400],60,mini(i),{gira:12,z0:1,z:.55,som:1}):''}).join('')
   +KX.map(([x,c,tc],i)=>bota(t,{x:X(i),y:390,w:264,h:150,t0:s.c+.25+i*.07,de:'baixo',dur:.32,sd:i+9,mudo:i>0},()=>em(0,0,O.caixote(x,c,27,190,tc),0,1.300))+(cheio(i)?em(X(i)+124,344,recorta(`<circle r="46" fill="${C.am}"/>`)+txt(cheio(i),0,20,58,{a:'middle'})):'')).join(''))},
// 3. o que não pode esperar
(t,s)=>{const[a,b,c]=s.d,mi=s.q('minha')-.3,ne=s.q('Nenhum')-.2,es=s.q('este')-.25;
  return voo(t,[640,300,1.120],[ne,600,330,1.060,.8],[es,720,330,1.040,.7])(fundo(C.ver,pontos('#a32520',-60,-60,44,32,21,8))+O.madeira(560)
   +(t>mi-.8?bota(t,{x:mist(230,60,suave(lim((doze(t)-ne)/.4))),y:mist(180,116,suave(lim((doze(t)-ne)/.4))),w:820,h:130,g:-1.200,t0:Math.max(s.c+.1,mi-.8),de:'cima',dur:.34,sd:4},()=>O.coment(a,800,{h:130,z:46,sd:6,pele:'#e6b08a',cab:'#a8552a'})):'')
   +(t>ne?bota(t,{x:110,y:290,w:230,h:270,t0:ne-.05,de:'baixo',dur:.34,sd:5},()=>em(0,0,O.vigia(t,{alerta:1,olha:1}),0,1.180))
     +(t<es+.3?bota(t,{x:440,y:290,w:210,h:260,g:3,t0:ne+.05,de:'dir',dur:.32,t1:es-.05,para:'baixo',sd:6},()=>peca(corta(206,256,14,1.600),C.pap,lista(6,i=>`<path d="M24 ${42+i*34}H${180-(i*47%50)}" stroke="#e3dac6" stroke-width="8" stroke-linecap="round" stroke-dasharray="4 14"/>`)))+xis(t,ne+.45,544,418,76,{cor:C.ver,esp:17,s:4}):''):'')
   +(t>es?bota(t,{x:870,y:250,w:270,h:320,t0:es,de:'dir',dur:.36,sd:7},()=>em(0,0,dona(t,{boca:3,olha:-1}),0,1.120))+seta(t,es+.2,[400,430],[580,350],[812,400],{cor:C.am,esp:15,s:3}):''))
   +(t>ne+.3&&t<es?poeTira(t,ne+.4,b,60,850,360,-3,'perto',{cor:C.tin,tin:C.pap,t1:es-.05,para:'dir'}):'')+(t>es?poeTira(t,es+.25,c,72,620,470,-3,'perto',{cor:C.am}):'')},
// 4. a reclamação: conferir antes, responder com o próximo passo
(t,s)=>{const[a,b,c]=s.d,re=s.q('reservei')-.35,co=s.q('confere')-.3,ch=s.q('chegou')-.3,pr=s.q('próximo')-.35,se=s.q('separado')-.8;
  return voo(t,[620,310,1.100],[co,640,330,1.050,.8],[pr,640,345,1.050,.8])(fundo(C.mar,pontos('#dcc9a2',-60,-60,44,32,21,8))
   +bota(t,{x:mist(230,70,suave(lim((doze(t)-co)/.4))),y:mist(210,110,suave(lim((doze(t)-co)/.4))),w:760,h:110,g:-1,t0:s.c+.15,de:'cima',dur:.34,sd:4},()=>O.coment(a,740,{h:110,z:42,sd:6,cor:C.ros,pele:'#6b432c',cab:'#1d120c'}))
   +(t>co&&t<pr+.4?bota(t,{x:120,y:270,w:240,h:260,g:2,t0:co,de:'baixo',dur:.34,t1:pr,para:'baixo',sd:5},()=>peca(corta(236,256,14,1.600),C.pap,`<path d="${corta(236,60,24,1.200)}" fill="${C.fol}"/>`+txt('prazo',118,42,38,{a:'middle',cor:C.pap})+txt('quinta',118,128,54,{a:'middle'})+txt('18h',118,214,84,{a:'middle',cor:C.fol})))
     +(t>ch?bota(t,{x:480,y:262,w:470,h:280,g:-1.500,t0:ch,de:'dir',dur:.34,t1:pr,para:'baixo',sd:6},()=>peca(corta(466,276,15,1.800),C.pap,txt('a mensagem chegou',233,64,40,{a:'middle',cor:'#75726c'})+txt('quinta',233,136,54,{a:'middle'})+txt('18h40',233,236,100,{a:'middle',cor:C.ver}))):''):'')
   +(t>pr?bota(t,{x:90,y:270,w:560,h:200,g:-.8,t0:pr+.1,de:'esq',dur:.34,sd:7},()=>O.balao(c,570,44,C.fol,C.pap,'esq',5)):'')
   +(t>se?bota(t,{x:790,y:270,w:330,h:270,g:2,t0:se,de:'cima',dur:.32,sd:8},()=>em(20,60,O.redondo(1),0,1.900)+em(120,190,O.etiqueta('reservado',C.am,34),-6,1)):''))
   +(t>pr?poeTira(t,pr+.05,'próximo passo',50,1034,40,2,'dir',{cor:C.tom,tin:C.pap}):t>co?poeTira(t,co+.05,'conferir antes',50,1034,40,2,'dir',{cor:C.tin,tin:C.am,t1:pr-.05,para:'dir'}):'')},
// 5. cinco prontas, duas em "não sei"
(t,s)=>{const[a,b]=s.d,ci=s.q('cinco')-.25,ap=s.q('aprova')-.3,ou=s.q('outros')-.3,me=s.q('mesma')-.3;
  return voo(t,[520,330,1.080],[ou,740,330,1.080,.9])(fundo(C.fol,pontos('#6f9266',-60,-60,44,32,21,8))
   +lista(7,i=>{const p=i<5,x=p?90+(i%2)*250:760+(i-5)*30,y=p?150+Math.floor(i/2)*118:210+(i-5)*130;return t>s.c+.06+i*.08?bota(t,{x,y,w:230,h:104,g:(i%3-1)*1.500,t0:s.c+.06+i*.08,de:p?'esq':'dir',dur:.3,sd:i+3,mudo:i%2},()=>em(0,0,mini(i,!p&&t>ou?C.am:C.pap),0,1.360))+(p&&t>ap+i*.09?bota(t,{x:x+176,y:y-12,w:60,h:60,t0:ap+i*.09,de:'perto',dur:.18,sd:i+12,mudo:i%2},()=>em(28,28,recorta(`<circle r="27" fill="${C.pet}"/>`)+`<path d="M-13 1l9 11 18-23" stroke="${C.pap}" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`)):''):''})
   +(t>me?em(980+Math.sin(doze(t)*8)*8,290,O.escreve(PADARIA.dona.pele,C.tom),0,1):''))
   +(t>ci?poeTira(t,ci,a,68,330,34,-2,'esq',{cor:C.tin,tin:C.am}):'')+(t>ou?poeTira(t,ou+.1,b,54,900,54,2,'dir',{cor:C.tom,tin:C.pap}):'')},
// 6. muita gente viu, pouca gente reservou
(t,s)=>{const L=s.d,h=[s.q('vídeo')-.3,s.q('convite')-.3],r=[s.q('seis')-.35,s.q('dezoito')-.4],W=[380,76];
  return voo(t,[600,280,1.100],[h[1],640,330,1.030,.8])(fundo(C.am,pontos('#e8ab00',-60,-60,44,32,21,8))
   +L.map(([n,v,q],i)=>{const y=110+i*224,k=suave(lim((doze(t)-h[i]-.5)/.5)),m=+q;return(t>s.c+.06+i*.12?bota(t,{x:80,y,w:1110,h:204,g:i?.5:-.5,t0:s.c+.06+i*.12,de:i?'dir':'esq',dur:.36,sd:i+3},()=>peca(corta(1106,200,i+13,2),C.pap,(t>h[i]?em(18,28,O.formato(i?0:2,'',{t}),0,.54)+txt(n,146,60,40):'')
       +(k>0?`<path d="${corta(Math.max(10,Math.round(W[i]*k)),46,i+33,1.200)}" transform="translate(146 86)" fill="${C.cin}"/>`+(k>.8?txt(v+' pessoas',146,176,34,{f:'l',cor:'#75726c'}):''):'')
       )+(t>r[i]?lista(m,j=>doze(t)>r[i]+j*.045?em(700+(j%6)*62,26+Math.floor(j/6)*50,O.redondo(j%2),0,.38):''):'')+(t>r[i]+.3?bota(t,{x:560,y:60,w:130,h:110,t0:r[i]+.3,de:'perto',dur:.2,sd:i+22},()=>txt(q,120,92,104,{a:'end',cor:i?C.fol:C.ver})):'')):'')}).join(''))},
// 7. um apresenta, o outro vende
(t,s)=>{const[a,b,c]=s.d,ve=s.q('vende')-.3,do_=s.q('dois')-.4,la=s.f(1)-.1,co=s.q('Comece')-.2;
  return t<la+.3?voo(t,[460,330,1.120],[ve,740,330,1.120,.7],[do_,640,330,1.020,.7])(fundo(C.ceu,pontos('#8fbfc7',-60,-60,44,32,21,8))+O.madeira(560)
     +[[2,a,s.c+.05,210,'esq',C.tin,C.am],[0,b,ve,790,'dir',C.tom,C.pap]].map(([k,x,t0,X,de,cor,tin],i)=>t>t0?bota(t,{x:X,y:200,w:250,h:340,g:i?2:-2,t0,de,dur:.34,t1:la-.03,para:i?'dir':'esq',sd:i+3},()=>em(0,0,O.formato(k,'',{t}),0,1.250)):'').join('')
     +(t>do_?bota(t,{x:560,y:300,w:130,h:130,t0:do_,de:'perto',dur:.22,t1:la-.03,para:'baixo',sd:6},()=>txt('+',65,110,170,{a:'middle',cor:C.tom})):''))
     +poeTira(t,s.c+.15,a,62,330,112,-2,'esq',{cor:C.tin,tin:C.am,t1:la-.05,para:'cima'})+(t>ve?poeTira(t,ve+.1,b,62,920,112,2,'dir',{cor:C.tom,tin:C.pap,t1:la-.05,para:'cima'}):'')
   :voo(t,[640,330,1.030],[co,560,330,1.080,.8])(O.quadriculado()+lista(10,i=>{const k=la+.1+i*.06,v=i===6&&t>co;return doze(t)>k?em(130+(i%4)*262+(i>7?262:0),170+Math.floor(i/4)*124,mini(i,v?C.am:C.pap),v?-3:(i%3-1)*1.500,v?1.560:1.460):''})
     +(t>co?risca(t,co+.1,.6,laco(776,352,150,88,4,1.150),{cor:C.ver,esp:12,s:4})+bota(t,{x:896,y:246,w:80,h:80,t0:co+.4,de:'perto',dur:.2,sd:9},()=>recorta(`<circle cx="40" cy="40" r="36" fill="${C.ver}"/>`)+txt('1',40,58,52,{a:'middle',cor:C.pap})):''))
     +poeTira(t,la+.2,c,64,340,40,-2,'esq',{cor:C.am})}];
CENAS['instagram-publicar-exemplo'].vira={1:'dir',2:'baixo',3:'dir',4:'dir',5:'baixo',6:'dir'};
CENAS['instagram-publicar-exemplo'].capa={cena:0,t:s=>s.q('dona')-.35};}
