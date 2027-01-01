// Milhares de skills prontas, um minuto para instalar. Como a loja de bicicletas escolheu uma, e provou que servia.
{const areia=()=>fundo('#ead7ae',pontos('#e0ca98',-60,-60,44,32,21,8)),claro=()=>fundo('#cfe2e8',pontos('#bcd6de',-60,-60,44,32,21,8)),esc=()=>fundo(C.pet,pontos('#1a434b',-60,-60,44,32,21,8)),rosa=()=>fundo('#f0cfc4',pontos('#e7beb1',-60,-60,44,32,21,8)),
 LU={pele:'#c98d62',cabelo:'#2a1a12',tipo:'coque',roupa:C.fol,brinco:C.am},K=[C.am,C.ceu,C.tom,C.ros,C.fol,C.mos],cx=(i,z=1,s='')=>em(0,0,O.caixa(s||'skill',K[i%6],38,i%6===0?'#d9a400':undefined),0,z),
 loja=()=>recorta(`<path d="M0 70H430V390H0Z" fill="${C.pap}"/><path d="M-14 70H444V104H-14Z" fill="${C.mae}"/><path d="M20 0H410V74H20Z" fill="${C.pet}"/><path d="M30 150H270V330H30Z" fill="#bfe0e8"/><path d="M300 160H396V390H300Z" fill="${C.fol}"/><path d="M314 176H382V264H314Z" fill="#bfe0e8"/>`)+txt('Bicicletas',215,54,52,{a:'middle',cor:C.am})+em(46,182,O.bicicleta(C.tom),0,.640);
const XX=(x,y,f)=>`<g opacity="${f?.25:1}"><path d="M${x} ${n1(y)}h76v70h-76z" fill="${f?C.cin:C.tom}"/>`+txt('×',x+38,y+53,56,{a:'middle',cor:C.pap})+'</g>';
CENAS['skills-escolher']=[
// 1. uma montanha, um minuto
(t,s)=>{const[ml,um]=s.d,a=s.q('milhares')-.5,b=s.q('instalar')-.4,c=s.q('problema')-.5,n=Math.floor(lim((t-s.c)/2.400)*21),P=[];[7,6,5,3].forEach((q,l)=>{for(let i=0;i<q;i++)P.push([640-q*76+i*152,470-l*112])});
  return voo(t,[640,420,1.180],[a,640,344,1.040,1.100],[c,640,330,1.080,.7])(areia()+O.madeira(604)
   +P.slice(0,n).map(([x,y],i)=>{const r=i===18&&t>c;return bota(t,{x,y,w:150,h:130,g:r?Math.sin(t*30)*4:0,t0:s.c+i*.114,de:'cima',dur:.2,sd:i+2,mudo:i%3>0},()=>cx(r?2:i+(i>6)+(i>12)))+(r?em(x+75,y+86,peca(roda(46,5),C.pap,txt('?',0,26,76,{a:'middle',cor:C.ver}))):'')}).join('')
   +(t>a?poeTira(t,a,ml,92,250,74,-3,'cima',{cor:C.tom,tin:C.pap}):'')+(t>b?bota(t,{x:940,y:64,w:300,h:220,t0:b,de:'dir',dur:.32,sd:5},()=>em(150,82,O.relogio(12+((t-b)*2.200)%12,74,C.am)))+poeTira(t,b+.25,um,38,1050,250,2,'dir',{cor:C.ceu}):''))},
// 2. pela fama ou pela tarefa
(t,s)=>{const[fm,tf,tr,rc]=s.d,a=s.q('fama')-.5,b=s.q('tarefa')-.5,c=s.q('troca')-.4,d=s.q('reclamação')-.5,e=s.q('procura')-.5,n=Math.floor(lim((t-a-.5)/1)*10);
  return voo(t,[330,344,1.130],[a,760,344,1.060,1],[b,760,350,1.060,.6])(claro()+O.madeira(604)
   +bota(t,{x:60,y:210,w:440,h:395,t0:s.c+.02,de:'baixo',dur:.36,sd:3},()=>loja())+(t<a+.3?bota(t,{x:520,y:180,w:240,h:110,t0:s.q('responder')-.4,t1:a,para:'cima',de:'perto',dur:.28,sd:4},()=>O.balao('posso trocar?',300,40,C.pap,C.tin,'esq',2)):'')
   +(t>a&&t<b+.3?poeTira(t,a,fm,74,890,72,-2,'cima',{cor:C.am,t1:b-.04,para:'cima'})+lista(n,i=>bota(t,{x:620+(i%5)*120,y:i>4?400:250,w:120,h:110,g:(i*37)%20-10,t0:a+.5+i*.1,t1:b+(i%4)*.03,para:'baixo',de:'cima',dur:.2,sd:i+2,mudo:i%2},()=>cx(i,.800)+em(60,-16,`<path d="M0-22l6 15 16 1-12 10 4 16-14-9-14 9 4-16-12-10 16-1z" fill="${C.am}" stroke="${C.pap}" stroke-width="4"/>`))):'')
   +(t>b?poeTira(t,b,tf,74,890,72,2,'cima',{cor:C.tom,tin:C.pap})+em(890,370,bota(t,{x:-150,y:-150,w:300,h:300,t0:b+.2,de:'perto',dur:.32,sd:6},()=>em(150,150,O.alvo(140)))):'')
   +(t>c?em(mist(640,770,volta(lim((t-c)/.4))),330,tira(tr,56,C.am,C.tin,4).s,-3):'')+(t>d?em(mist(1100,830,volta(lim((t-d)/.4))),408,tira(rc,56,C.ceu,C.tin,5).s,2):'')+(t>e?O.brilho(t,[[740,240,28],[1060,250,32],[1050,500,26]],C.tom):''))},
// 3. o que tem na pasta
(t,s)=>{const[n1_,d1,n2_,d2,n3_,d3]=s.d,a=s.q('abre')-.4,h=[s.q('texto')-.4,s.q('programa')-.45,s.q('arquivo')-.5],X=[110,460,820],f=[()=>O.folha(300,300,{linhas:0,sd:4,x:txt(n1_,150,62,42,{a:'middle',cor:C.ver})+`<path d="M34 110h220M34 146h190M34 182h230M34 218h150M34 254h200" stroke="${C.cin}" stroke-width="13" stroke-linecap="round"/>`}),()=>O.janela(310,300,{barra:C.pet,cor:C.noi},txt(n2_,24,42,38,{cor:C.am})+`<path d="M28 84h90M54 122h180M54 160h120M82 198h150" stroke="${C.ceu}" stroke-width="13" stroke-linecap="round"/>`),()=>O.folha(300,300,{linhas:0,sd:6,cor:C.ros,x:txt(n3_,150,62,42,{a:'middle',cor:C.ver})+em(200,140,O.plugue(C.tom,20),0,.800)+`<path d="M34 250h180" stroke="${C.pap}" stroke-width="13" stroke-linecap="round"/>`})];
  return voo(t,[640,344,1.080],[a,640,344,1.040,.8])(rosa()+O.madeira(604)
   +f.map((g,i)=>t>h[i]?salta(t,h[i],.55,[520,380],[X[i],96],90,g(),{g:[-3,1,3][i],z0:.3})+poeTira(t,h[i]+.5,[d1,d2,d3][i],44,X[i]+[150,158,156][i],416,[-2,1,2][i],'perto',{cor:[C.fol,C.am,C.tom][i],tin:i===1?C.tin:C.pap}):'').join('')
   +bota(t,{x:470,y:mist(260,452,suave(lim((t-h[0]+.3)/.4))),w:350,h:260,t0:s.c+.02,de:'perto',dur:.32,sd:5},()=>em(0,0,O.pasta(C.am,'',t>a?22:0),0,1.400))+(t<a+.1?em(600,360,O.lupa(60,'','pa'),Math.sin(t*4)*6):''))},
// 4. o programa que ninguém leu
(t,s)=>{const[nm,pg]=s.d,a=s.q('olha')-.35,b=s.q('não')-.3;
  return voo(t,[520,344,1.100],[a,640,344,1.060,.7])(esc()+O.madeira(604)
   +bota(t,{x:120,y:78,w:640,h:500,t0:s.c+.02,de:'esq',dur:.32,sd:4},()=>O.janela(630,490,{barra:C.ver,cor:C.noi},txt(nm,34,58,50,{cor:C.am})+lista(7,i=>`<path d="M${40+[0,36,36,72,72,36,0][i]} ${112+i*46}h${[170,290,210,330,180,260,120][i]}${i%2?`m26 0h${60+i*14}`:''}" stroke="${[C.ceu,C.pap,C.ros,C.pap,C.mos,C.ceu,C.pap][i]}" stroke-opacity=".8" stroke-width="15" stroke-linecap="round"/>`)))
   +bota(t,{x:850,y:280,w:310,h:330,t0:s.c+.14,de:'dir',dur:.32,sd:5},()=>em(0,0,O.gente({...LU,boca:t>b?4:1,pisca:pisca(t),olha:-1}),0,1.080))+(t>b?[0,1,2].map(i=>txt('?',860+i*130,230-i%2*50+Math.sin(t*3+i)*8,[90,120,80][i],{cor:C.am})).join('')+poeTira(t,b+.3,pg,54,440,500,-3,'baixo',{cor:C.am}):''))},
// 5. a prova: sem e com
(t,s)=>{const[sm,cm,c1,c2,m1,m2]=s.d,a=s.q('prova')-.75,p5=s.q('cinco')-.35,b=s.q('correções')-.5,b2=s.q('dez')-.35,c=s.q('tempo')-.4,c2_=s.q('quarenta')-.4,B=(x,h0,v,mx,cor,et,k)=>{if(t<=h0)return'';const q=suave(lim((t-h0)/.55)),H=Math.round(230*v/mx*q)+2;return em(x,476,recorta(`<path d="M0 0V${-H}H118V0Z" fill="${cor}"/>`)+(q>.9?txt(et.split(' ')[0],59,-H-18,64,{a:'middle',cor:k%2?C.ver:C.fol}):''))};
  return voo(t,[640,344,1.060],[b,400,344,1.120,.8],[c-.1,880,344,1.120,.8],[c2_+.7,640,344,1.040,.6])(areia()+O.madeira(604)
   +(t<b?poeTira(t,a,'a prova',110,640,100,-3,'perto',{cor:C.tom,tin:C.pap,t1:b-.06,para:'cima'})+lista(Math.floor(lim((t-p5)/.7)*5),i=>bota(t,{x:220+i*172,y:290,w:150,h:180,g:[-4,3,-2,4,-3][i],t0:p5+i*.14,t1:b-.06+i*.02,para:'baixo',de:'cima',dur:.22,sd:i+3},()=>O.folha(150,170,{linhas:3,sd:i+2,cor:[C.pap,C.ceu][i%2],y0:70,x:txt('pedido '+(i+1),75,42,30,{a:'middle',cor:C.ver})}))):'')
   +[[b,210,'correções'],[c,690,'minutos']].map(([h,x,n],i)=>t>h?bota(t,{x:x-40,y:84,w:470,h:500,g:0,t0:h,de:'baixo',dur:.32,sd:i+5},()=>peca(corta(460,490,i+6,2),C.pap,txt(n,230,60,48,{a:'middle'})+`<path d="M34 392H426" stroke="${C.tin}" stroke-width="6"/>`+txt(sm,119,446,42,{a:'middle',f:'l'})+txt(cm,321,446,42,{a:'middle',f:'l'}))):'').join('')
   +B(230,b+.3,17,17,C.tom,c1,1)+B(432,b2,10,17,C.fol,c2,2)+B(710,c+.3,50,50,C.tom,m1,3)+B(912,c2_,40,50,C.fol,m2,4))},
// 6. onde ela ajudou
(t,s)=>{const[tr,aj,ps,nm]=s.d,a=s.q('esconde')-.35,b=s.q('troca')-.4,c=s.q('ajudou')-.3,d=s.q('pergunta')-.4,e=s.q('mudou')-.35;
  return voo(t,[640,344,1.080],[b-.2,640,344,1.040,.7])(claro()+O.madeira(604)
   +(t<b+.1?bota(t,{x:400,y:110,w:480,h:430,t0:s.c+.02,t1:b-.02,para:'cima',de:'baixo',dur:.3,sd:5},()=>peca(corta(470,420,6,2),C.pap,txt('total',235,64,54,{a:'middle'})+`<path d="M90 340V110h110V340z" fill="${C.tom}"/><path d="M270 340V205h110V340z" fill="${C.fol}"/><path d="M50 342H420" stroke="${C.tin}" stroke-width="6"/>`))+(t>a?em(mist(900,650,suave(lim((t-a)/.5))),330,O.lupa(104,txt('?',0,44,130,{a:'middle',cor:C.ver}),'to')):''):'')
   +(t>b?bota(t,{x:120,y:88,w:490,h:490,g:-1,t0:b,de:'esq',dur:.32,sd:4},()=>peca(corta(480,480,4,2),C.pap,txt(tr,240,70,42,{a:'middle'})+lista(12,i=>XX(56+(i%4)*96,112+Math.floor(i/4)*88,i>4&&t>c+i*.06))))+(t>c?poeTira(t,c+.2,aj,80,362,440,-3,'perto',{cor:C.fol,tin:C.pap}):''):'')
   +(t>d?bota(t,{x:680,y:88,w:490,h:490,g:1,t0:d,de:'dir',dur:.32,sd:5},()=>peca(corta(480,480,5,2),C.pap,txt(ps,240,70,42,{a:'middle'})+lista(5,i=>XX(56+(i%4)*96,112+Math.floor(i/4)*88+(t>e-.4?-Math.abs(Math.sin((t-e+.4)*6+i))*8*Math.max(0,1-(t-e)/1.400):0),0))))+(t>e?poeTira(t,e,nm,64,924,440,2,'perto',{cor:C.cin}):''):''))},
// 7. uma por vez
(t,s)=>{const[fc,uv,se]=s.d,a=s.q('fica')-.35,b=s.q('próxima')-.4,c=s.q('semana')-.5,d=s.q('três')-.4,e=s.q('ninguém')-.35;
  return voo(t,[430,344,1.110],[b,640,344,1.050,.9])(areia()+O.madeira(604)
   +em(150,470,`<path d="M0 0H1000V24H0Z" fill="${C.mad}"/><path d="M0 24H1000V34H0Z" fill="${C.mae}"/>`)
   +bota(t,{x:230,y:290,w:220,h:190,t0:s.c+.02,de:'cima',dur:.3,sd:3},()=>cx(4,1.420))+(t>a?poeTira(t,a,fc,64,336,210,-4,'perto',{cor:C.fol,tin:C.pap}):'')
   +(t>b?bota(t,{x:560,y:290,w:220,h:190,t0:b,de:'cima',dur:.3,sd:4},()=>cx(0,1.420))+poeTira(t,b+.3,uv,54,660,92,-2,'cima',{cor:C.tom,tin:C.pap,t1:d,para:'cima'}):'')+(t>c?bota(t,{x:850,y:200,w:260,h:270,t0:c,t1:d,para:'dir',de:'dir',dur:.3,sd:5},()=>em(0,0,peca(corta(250,250,5,2),C.pap,`<path d="M0 0H250V58H0Z" fill="${C.ver}"/>`+txt(se,125,42,38,{a:'middle',cor:C.pap})+lista(7,i=>{const on=t>c+.3+i*.1;return`<path d="M${22+(i%4)*54} ${84+(i>3)*76}h44v56h-44z" fill="${on?C.fol:C.cin}"/>`})))):'')
   +(t>d?bota(t,{x:870,y:290,w:220,h:190,t0:d,de:'cima',dur:.26,sd:6},()=>cx(1,1.420)):'')+(t>e?[336,666,976].map((x,i)=>txt('?',x,[230,250,250][i]-Math.abs(Math.sin(t*4+i))*16-(i?0:60),110,{a:'middle',cor:C.ver})).join(''):''))},
// 8. a loja com a skill certa
(t,s)=>{const L=s.d,h=[s.q('tarefa')-.45,s.q('leia')-.3,s.q('prove')-.35],v=s.q('lista')-.4,e=s.q('cuidado')-.4;
  return voo(t,[560,344,1.070],[v-.1,660,344,1.030,.9])(rosa()+O.madeira(604)
   +L.map((x,i)=>t>h[i]?poeTira(t,h[i],x,[60,60,52][i],[290,290,330][i],82+i*114,[-2,1.500,-1][i],'esq',{cor:[C.am,C.ceu,C.tom][i],tin:i===2?C.pap:C.tin}):'').join('')
   +(t<v+.2?bota(t,{x:700,y:200,w:440,h:400,t0:s.c+.06,t1:v,para:'dir',de:'dir',dur:.34,sd:3},()=>loja()):'')
   +(t>v?bota(t,{x:690,y:74,w:480,h:520,g:1,t0:v,de:'baixo',dur:.36,sd:6},()=>peca(corta(470,510,7,2),C.pap,txt('Lista do mês',235,66,54,{a:'middle',cor:C.ver})+lista(4,i=>`<path d="M34 ${104+i*98}h72v72h-72z" fill="${K[i]}"/><path d="M130 ${126+i*98}h250" stroke="${C.tin}" stroke-opacity=".6" stroke-width="13" stroke-linecap="round"/>`+(t>e+i*.14?`<path d="M130 ${148+i*98}h${[210,250,190,230][i]}v28H130z" fill="#ffe08a"/>`+txt('cuidado',140,171+i*98,26,{cor:C.ver,f:'l'}):`<path d="M130 ${160+i*98}h180" stroke="${C.cin}" stroke-width="11" stroke-linecap="round"/>`)))):''))}];
CENAS['skills-escolher'].vira={1:'dir',2:'baixo',3:'dir',4:'esq',5:'baixo',6:'dir',7:'baixo'};
CENAS['skills-escolher'].capa={cena:0,t:s=>s.fim-.2,fundo:()=>areia()+O.madeira(590)+[[40,460,0],[190,460,1],[110,346,2],[960,460,3],[1110,460,4],[1030,346,5]].map(([x,y,i])=>em(x,y,cx(i))).join(''),x:()=>em(210,44,tira('Milhares prontas.',108,C.am,C.tin,4).s,-2)+em(350,190,tira('Qual presta?',112,C.tom,C.pap,6).s,1.500)};}
