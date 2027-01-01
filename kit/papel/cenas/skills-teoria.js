// Toda sexta a mesma explicação. Uma pasta com a receita dentro, e uma etiqueta que decide se ela acorda.
{const rosa=()=>fundo('#f0cfc4',pontos('#e7beb1',-60,-60,44,32,21,8)),claro=()=>fundo('#cfe2e8',pontos('#bcd6de',-60,-60,44,32,21,8)),esc=()=>fundo(C.pet,pontos('#1a434b',-60,-60,44,32,21,8)),areia=()=>fundo('#ead7ae',pontos('#e0ca98',-60,-60,44,32,21,8)),
 EU={pele:'#8d5a3b',cabelo:'#1d120c',tipo:'chanel',roupa:C.am,brinco:C.tom},
 pt=(x,y,cor,et,g=0,z=30)=>em(x,y,O.pasta(cor)+em(16,76,peca(corta(208,62,4,1.500),C.pap,txt(et,104,42,z,{a:'middle'}))),g,.860);
CENAS['skills-teoria']=[
// 1. as sextas repetidas
(t,s)=>{const[sx,dn,uv]=s.d,h=[s.c+.35,s.q('explicação')-.4,s.q('formato')-.4,s.q('regras')-.4,s.q('correção')-.4],b=s.q('ensinasse')-.45,K=['explicar','formato','regras','corrigir'];
  return voo(t,[360,344,1.130],[h[1],640,344,1.040,1])(rosa()+O.madeira(594)
   +(t<b+.2?[0,1,2,3,4].map(i=>t>h[i]?bota(t,{x:110+i*216,y:92+i%2*18,w:180,h:190,g:[-4,3,-2,4,-3][i],t0:h[i],t1:b,para:'cima',de:'cima',dur:.26,sd:i+2},()=>em(0,0,O.calendario('sex',C.ver,46),0,1.280)):'').join('')
     +[0,1,2,3].map(i=>t>h[i+1]?bota(t,{x:110+(i+1)*216,y:292+(i+1)%2*18,w:190,h:80,t0:h[i+1]+.1,t1:b,para:'baixo',de:'perto',dur:.22,sd:i+5,mudo:1},()=>tira(K[i],38,i===3?C.tom:C.pap,i===3?C.pap:C.tin,i+3).s):'').join('')
     +(t>h[4]+.3?poeTira(t,h[4]+.3,dn,84,980,452,-5,'perto',{cor:C.am,t1:b,para:'dir'}):''):'')
   +bota(t,{x:90,y:290,w:290,h:310,t0:s.c+.02,de:'baixo',dur:.34,sd:3},()=>em(0,0,O.gente({...EU,boca:t>b?1:3,pisca:pisca(t),olha:1}),0,1.030))
   +(t>b?poeTira(t,b,uv,96,780,150,-3,'perto',{cor:C.tom,tin:C.pap})+em(620,300,bota(t,{x:0,y:0,w:240,h:180,t0:b+.3,de:'dir',dur:.34,sd:6},()=>em(0,0,O.pasta(C.am,'',26),0,1.300)))+(t>b+.7?O.brilho(t,[[600,290,24],[960,300,28],[930,540,20]],C.tom):''):''))},
// 2. o que tem na pasta
(t,s)=>{const[sk,md,rc,mo,pr]=s.d,a=s.q('skill')-.3,b=s.q('receita')-.45,c=s.q('modelo')-.45,d=s.q('programa')-.45;
  return voo(t,[640,370,1.060],[b,600,344,1.090,.8],[c,660,344,1.040,.8])(claro()+O.madeira(594)
   +(t>b?bota(t,{x:330,y:80,w:330,h:380,g:-3,t0:b,de:'baixo',dur:.4,sd:5},()=>O.folha(320,390,{linhas:0,sd:7,x:txt(md,160,62,46,{a:'middle',cor:C.ver})+lista(4,i=>`<circle cx="50" cy="${118+i*56}" r="17" fill="${C.am}"/>`+txt(String(i+1),50,127+i*56,26,{a:'middle'})+`<path d="M84 ${118+i*56}h${[190,160,180,120][i]}" stroke="${C.cin}" stroke-width="13" stroke-linecap="round"/>`)})):'')
   +(t>c?bota(t,{x:690,y:130,w:220,h:280,g:5,t0:c,de:'baixo',dur:.36,sd:6},()=>O.folha(210,290,{linhas:0,sd:4,x:`<path d="M26 30h158v60H26z" fill="${C.ceu}"/><path d="M26 112h72v64H26zM112 112h72v64h-72z" fill="${C.ros}"/><path d="M26 200h158M26 228h110" stroke="${C.cin}" stroke-width="11" stroke-linecap="round"/>`})):'')+(t>d?bota(t,{x:960,y:170,w:200,h:210,g:-4,t0:d,de:'baixo',dur:.36,sd:7},()=>em(0,0,O.janela(210,190,{barra:C.pet,cor:C.noi},`<path d="M24 34h90M44 66h110M44 98h70" stroke="${C.am}" stroke-width="13" stroke-linecap="round"/>`),0,1)):'')
   +bota(t,{x:mist(430,400,suave(lim((t-b)/.4))),y:348,w:470,h:260,t0:s.c+.04,de:'perto',dur:.32,sd:4},()=>em(0,0,O.pasta(C.am)+(t>a?txt(sk,120,138,62,{a:'middle',cor:C.ver}):''),0,1.360))
   +(t>b+.35?poeTira(t,b+.35,rc,46,230,250,-5,'esq',{cor:C.tom,tin:C.pap}):'')+(t>c+.3?poeTira(t,c+.3,mo,46,840,420,3,'baixo',{cor:C.ceu}):'')+(t>d+.3?poeTira(t,d+.3,pr,46,1076,392,-3,'baixo',{cor:C.fol,tin:C.pap}):''))},
// 3. ele só lê as etiquetas
(t,s)=>{const[et,cb]=s.d,a=s.q('Lê')-.3,b=s.q('combinou')-.4,c=s.q('abre')-.35,N=['contrato','viagem','relatório','convite','agenda','receitas'],K=[C.ceu,C.ros,C.am,C.mos,C.ceu,C.ros],P=i=>[250+(i%3)*270,92+(i>2)*236],q=lim((t-a)/1.500),li=Math.min(5,Math.floor(q*6)),tx=t>b?P(2)[0]+110:t>a?P(li)[0]+110:640+Math.sin(t*2)*300,ty=t>b?P(2)[1]+96:t>a?P(li)[1]+96:300+Math.cos(t*2)*60;
  return voo(t,[640,344,1.040],[b,720,300,1.160,.8],[c,660,344,1.050,.7])(areia()
   +em(214,70,O.estante(2,860,236),0,1)+N.map((n,i)=>{const v=i===2&&t>b,z=v?suave(lim((t-b)/.3)):0;return v?'':bota(t,{x:P(i)[0],y:P(i)[1],w:210,h:160,t0:s.c+.05+i*.06,de:'cima',dur:.24,sd:i+2,mudo:i%2},()=>`<g opacity="${t>b?.55:1}">`+pt(0,0,K[i],n,0,34)+'</g>')}).join('')
   +(t>b?em(P(2)[0]-10,P(2)[1]-10-suave(lim((t-b)/.3))*6,pt(0,0,C.tom,N[2],0,34),-2,1.100)+marca(t,b+.1,P(2)[0]-20,P(2)[1]-20,250,200,{cor:C.am,op:.25}):'')
   +(t<c+.5?em(tx,ty,O.lupa(74,t>a?txt(N[t>b?2:li],0,13,[38,44,38,40,40,38][t>b?2:li],{a:'middle'}):'','et'),0,1):'')+(t>a&&t<b?poeTira(t,a,et,54,1010,500,-3,'dir',{cor:C.tom,tin:C.pap,t1:b-.05,para:'dir'}):'')
   +(t>b+.25?poeTira(t,b+.25,cb,64,940,300,-4,'perto',{cor:C.fol,tin:C.pap}):'')+(t>c?bota(t,{x:360,y:150,w:330,h:400,g:-3,t0:c,de:'perto',dur:.34,sd:6},()=>O.folha(320,380,{linhas:0,sd:7,x:txt('a receita',160,62,46,{a:'middle',cor:C.ver})+lista(4,i=>`<circle cx="50" cy="${118+i*56}" r="17" fill="${C.am}"/>`+txt(String(i+1),50,127+i*56,26,{a:'middle'})+`<path d="M84 ${118+i*56}h${[190,160,180,120][i]}" stroke="${C.cin}" stroke-width="13" stroke-linecap="round"/>`)})):''))},
// 4. a etiqueta que não chama, e a que chama
(t,s)=>{const[fr,f1,f2]=s.d,a=s.q('Ajuda')-.3,x=s.q('ninguém')-.35,b=s.q('Fecha')-.3,c=s.q('Relatório')-.3,d=s.q('Escreva')-.3;
  return voo(t,[400,330,1.100],[b-.1,780,344,1.070,.9],[d,640,344,1.030,.9])(claro()+O.madeira(594)
   +bota(t,{x:110,y:160,w:440,h:390,t0:s.c+.04,de:'esq',dur:.34,sd:4},()=>em(0,0,O.pasta(C.cin),0,1.760)+em(36,150,peca(corta(370,100,4,2),C.pap,t>a?mao(fr.slice(0,Math.ceil(fr.length*lim((t-a)/1.200))),24,64,46,C.cin,0,'start'):`<path d="M30 50H${n1(60+Math.abs(Math.sin(t*2))*240)}" stroke="${C.cin}" stroke-width="10" stroke-linecap="round"/>`)))
   +(t>x?xis(t,x,500,508,50,{cor:C.ver,esp:20})+[0,1,2].map(i=>{const u=(t*.5+i*.33)%1;return`<g opacity="${n1((1-u)*100)/100}">`+txt('z',470+i*26+u*20,170-u*70-i*8,40+i*14,{cor:C.pet})+'</g>'}).join(''):'')
   +(t>b-.2?bota(t,{x:700,y:160,w:440,h:390,t0:b-.2,de:'dir',dur:.34,sd:5},()=>em(0,0,O.pasta(C.am),0,1.760)+em(24,112,peca(corta(400,64,5,2),C.pap,mao(f1.slice(0,Math.ceil(f1.length*lim((t-b)/.8))),20,46,48,C.tin,0,'start')))+(t>c?em(24,190,peca(corta(400,64,6,2),C.pap,mao(f2.slice(0,Math.ceil(f2.length*lim((t-c)/.9))),20,46,48,C.tin,0,'start'))):'')):'')
   +(t>c+1?certo(t,c+1,1120,500,58,{esp:24}):'')+(t>d?poeTira(t,d,'palavras de verdade',58,920,76,-2,'cima',{cor:C.tom,tin:C.pap}):''))},
// 5. instalada e esquecida
(t,s)=>{const[ins,ng]=s.d,a=s.q('instalada')-.35,b=s.q('nunca')-.35;
  return voo(t,[560,344,1.100],[b,640,344,1.060,.8])(esc()+`<path d="M230 486H1050" stroke="${C.mad}" stroke-width="24"/>`
   +bota(t,{x:420,y:216,w:330,h:260,t0:s.c+.03,de:'cima',dur:.32,sd:4},()=>em(0,0,O.pasta(C.am)+txt('Skill',120,138,58,{a:'middle',cor:C.ver}),0,1.440))
   +(t>a?poeTira(t,a,ins,54,900,250,4,'dir',{cor:C.fol,tin:C.pap}):'')+(t>b?`<g opacity="${n1(lim((t-b)/.4)*80)/100}"><path d="M424 250L560 250M424 250L440 380M424 250L530 340M500 250Q476 296 430 312M540 250Q520 332 434 352" fill="none" stroke="${C.pap}" stroke-width="5" stroke-linecap="round"/></g>`+em(620,246+Math.sin(t*2.200)*34,`<path d="M0 ${n1(-120-Math.sin(t*2.200)*34)}V0" stroke="${C.pap}" stroke-width="4"/><circle r="20" fill="${C.tin}"/><path d="M-14-8l-24-14M-16 4l-26 2M14-8l24-14M16 4l26 2" stroke="${C.tin}" stroke-width="6" stroke-linecap="round"/><circle cx="-7" cy="4" r="5" fill="${C.pap}"/><circle cx="7" cy="4" r="5" fill="${C.pap}"/>`)+poeTira(t,b+.15,ng,64,640,66,-2,'cima',{cor:C.tom,tin:C.pap}):''))},
// 6. gaveta e receita
(t,s)=>{const[pj,os,sk,cf]=s.d,a=s.q('Projeto')-.35,b=s.q('Skill')-.35;
  return voo(t,[640,344,1.060],[a,400,344,1.120,.7],[b,880,344,1.120,.8],[s.fim-.9,640,344,1.030,.7])(rosa()+`<g transform="translate(640 0)"><path d="${corta(2600,2400,5,3,60)}" transform="translate(0 -900)" fill="${C.pap}"/><path d="${corta(2600,2400,6,3,60)}" transform="translate(9 -900)" fill="#a9cfae"/></g>`
   +bota(t,{x:110,y:180,w:470,h:320,t0:s.c+.04,de:'esq',dur:.34,sd:4},()=>em(0,0,O.gaveta(pj,t>a+.2?em(150,mist(170,20,volta(lim((t-a-.2)/.35))),O.folha(170,190,{linhas:4,sd:3})):'',C.pet),0,1))+(t>a+.3?poeTira(t,a+.3,os,58,330,72,-2,'cima',{cor:C.am}):'')
   +bota(t,{x:740,y:170,w:330,h:400,g:3,t0:s.c+.12,de:'dir',dur:.34,sd:5},()=>O.folha(330,380,{linhas:0,sd:7,x:txt(sk,165,66,54,{a:'middle',cor:C.ver})+lista(4,i=>{const on=t>b+.3+i*.22;return`<circle cx="52" cy="${122+i*58}" r="18" fill="${on?C.fol:C.am}"/>`+txt(String(i+1),52,132+i*58,27,{a:'middle',cor:on?C.pap:C.tin})+`<path d="M88 ${122+i*58}h${[190,160,180,120][i]}" stroke="${on?C.pet:C.cin}" stroke-width="14" stroke-linecap="round"/>`})}))+(t>b+.3?poeTira(t,b+.3,cf,58,930,72,2,'cima',{cor:C.tom,tin:C.pap}):''))},
// 7. o jeito mais fácil de criar
(t,s)=>{const L=s.d,h=[s.q('faça')-.3,s.q('corrija')-.35,s.q('transforme')-.3],q=suave(lim((t-h[2]-.2)/.5));
  return voo(t,[600,344,1.080],[h[1],660,344,1.040,.9])(claro()+O.madeira(594)
   +L.map((x,i)=>t>h[i]?poeTira(t,h[i],x,[62,62,54][i],[330,290,384][i],82+i*118,[-2,1.500,-1][i],'esq',{cor:[C.am,C.ceu,C.tom][i],tin:i===2?C.pap:C.tin}):'').join('')
   +bota(t,{x:760,y:110,w:400,h:440,g:1,t0:s.c+.06,de:'dir',dur:.36,sd:5},()=>q<1?em(200*q,220*q,O.janela(390,420,{barra:C.pet},[0,1,2,3].map(i=>t>h[0]+i*.35?`<path d="${corta(i%2?230:200,62,i+2,1.500)}" transform="translate(${i%2?130:24} ${24+i*82})" fill="${i%2?C.am:C.ceu}"/><path d="M${i%2?154:48} ${56+i*82}h${i%2?140:120}" stroke="${C.tin}" stroke-opacity=".55" stroke-width="11" stroke-linecap="round"/>`:'').join('')+(t>h[1]&&t<h[2]?risca(t,h[1]+.1,.5,[[40,300],[140,316],[240,296],[320,310]],{cor:C.ver,esp:10}):'')),0,1-q):'')
   +(q>.3?bota(t,{x:770,y:210,w:360,h:280,t0:h[2]+.35,de:'perto',dur:.32,sd:6},()=>em(0,0,O.pasta(C.am)+txt('Skill',120,138,62,{a:'middle',cor:C.ver}),0,1.540))+(t>h[2]+.7?O.brilho(t,[[750,200,26],[1160,220,30],[1150,500,22]],C.tom):''):''))}];
CENAS['skills-teoria'].vira={1:'dir',2:'baixo',3:'dir',4:'esq',5:'baixo',6:'dir'};
CENAS['skills-teoria'].capa={cena:0,t:s=>s.fim-.2,fundo:()=>rosa()+O.madeira(590)+em(30,262,O.gente({...EU,boca:1}),0,1.100)+em(930,250,O.pasta(C.am,'',26)+txt('Skill',120,138,58,{a:'middle',cor:C.ver}),4,1.300),x:()=>em(300,44,tira('Ensine uma vez.',100,C.am,C.tin,4).s,-2)+em(360,186,tira('Use sempre.',108,C.tom,C.pap,6).s,1.500)};}
