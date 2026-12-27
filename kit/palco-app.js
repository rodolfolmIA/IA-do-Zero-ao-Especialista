// PALCO DO APLICATIVO: cenas a mais para os vídeos que mostram o Orçamento da Família (app:1 em roteiros.js).
// gerar.js põe este arquivo dentro de palco.html. As telas vêm de filme.js: a imagem inteira de cada tela e o lugar de cada alvo.
//   capaapp  d:[título, frase, aparelho da esquerda, aparelho da direita]     abertura e capa do vídeo
//   app      d:{t:título, q:[passo de cada frase]}                            aparelho à esquerda e, à direita, a parte de que a fala trata, ampliada
//            passo: [tela, alvo, toque]. Mais de um na mesma frase: [[...],[...]]. toque: 1 toca no próprio alvo, "nome" toca em outro
//   dois     d:{t:título, a:[tela, nome], b:[tela, nome], vazio, ida, volta}  dois aparelhos e o que liga um ao outro
//   dica     d:[conselho]                                                     o conselho sai do envelope, na voz de quem ensina
// Uma cena pode ter v:"teoria" ou v:"exemplo": muda a voz e o rosto. Depende de V, T, at, tipos, av, E e st, de palco.html.
(()=>{
let TL={},U='',ESPERA=new Map();
document.head.append(Object.assign(document.createElement('style'),{textContent:`
.cena.app,.cena.doi{background:linear-gradient(90deg,transparent var(--col),#fff var(--col)),var(--am) radial-gradient(circle,var(--fu) 4px,transparent 4.8px) 0 0/40px 40px}.cena.doi{--col:0px}
.ap{position:absolute;inset:0}.ap .tit{position:absolute;top:26px;right:36px;font-size:47px;line-height:1.06;text-wrap:balance}
.apa{position:absolute;background:var(--pr);box-shadow:0 12px 0 #b98905}.apa.cel2{border-radius:36px;padding:10px}.apa.com2{border-radius:16px;padding:12px}.apa .tl{position:relative;overflow:hidden;background:#d3e8df;width:100%;height:100%}.apa.cel2 .tl{border-radius:27px}.apa.com2 .tl{border-radius:5px}
.apa.com2:after{content:"";position:absolute;left:36%;right:36%;top:100%;height:42px;background:linear-gradient(#0003,#0003 12px,transparent 12px),var(--pr);clip-path:polygon(12% 0,88% 0,100% 100%,0 100%)}
.cam{position:absolute;inset:0}.cam.muda{animation:chega .32s both cubic-bezier(.2,.8,.3,1);animation-delay:var(--t)}@keyframes chega{from{opacity:0;transform:translateX(46px)}}.cam img{display:block;width:100%}.cam .men{position:absolute;left:0;bottom:0}
.rol{animation:rola .65s both cubic-bezier(.5,0,.15,1);animation-delay:var(--t)}@keyframes rola{to{transform:translateY(var(--dy))}}
.foc,.lup{position:absolute;border:5px solid var(--ve);animation:perto .28s both cubic-bezier(.2,.9,.3,1.1),longe .16s forwards linear;animation-delay:var(--t),var(--f)}.foc{border-width:4px;border-radius:9px}.lup{border-radius:16px;overflow:hidden;background:#d3e8df;transform-origin:0 50%;box-shadow:0 10px 0 #e3dcc8}.lup img{position:absolute;display:block}@keyframes perto{from{opacity:0;transform:scale(.93)}}@keyframes longe{to{opacity:0}}
.con{position:absolute;inset:0;animation:ap .28s both linear,longe .16s forwards linear;animation-delay:var(--t),var(--f)}
.toq{position:absolute;width:var(--d);height:var(--d);margin:calc(var(--d)/-2) 0 0 calc(var(--d)/-2);border-radius:50%;background:#b9260f66;border:4px solid var(--ve);animation:toca .8s both ease-out;animation-delay:var(--t)}@keyframes toca{0%{opacity:0;transform:scale(1.7)}35%{opacity:1;transform:scale(.72)}60%{opacity:1;transform:scale(.8)}100%{opacity:0;transform:scale(1.5)}}
.ap .sub{inset:auto auto 16px;white-space:nowrap;font-size:23px;line-height:1.2;color:#5d594e;font-weight:500}
.capa2{position:absolute;inset:0;text-align:center}.capa2 .pla{position:absolute;left:50%;top:20px;transform:translateX(-50%);background:var(--am);box-shadow:0 0 0 14px var(--am);width:max-content;max-width:1180px}.capa2 h1{font-size:80px;line-height:1.02;text-wrap:balance}.capa2 p{font-size:36px;font-weight:600;margin-top:12px}
.cena.dic{background:#d3e8df}.env2{position:absolute;inset:0;width:1280px;height:608px}.not{position:absolute;left:250px;top:40px;width:780px;height:470px;background:var(--am);border:5px solid #10302a;border-radius:14px;color:#10302a;padding:44px 56px;font:700 62px/1.1 "Familjen Grotesk";text-align:center;text-wrap:balance;animation:tira .8s both cubic-bezier(.2,.9,.3,1.06);animation-delay:var(--t)}.not:before{content:"";position:absolute;inset:11px;border:2px solid #e0a800;border-radius:8px}@keyframes tira{from{transform:translateY(420px)}}.not span{position:relative}
.rot{position:absolute;left:0;right:0;top:518px;text-align:center;font:700 44px "Familjen Grotesk";color:#10302a}
.nap{position:absolute;text-align:center;font:700 32px "Familjen Grotesk"}.lig{position:absolute;inset:0;width:1280px;height:608px}.lig path{fill:none;stroke-width:9;stroke-linecap:round;stroke-dasharray:1;animation:tracar .7s both ease-in-out;animation-delay:var(--t)}.lig .pon{stroke-dasharray:none;animation:ap .3s both;animation-delay:var(--t)}.eti{position:absolute;font:700 31px/1.12 "Familjen Grotesk";text-align:center;text-wrap:balance}.eti small{display:block;font:500 25px/1.2 Figtree;margin-top:4px}
#av2{position:absolute;left:152px;bottom:14px;width:124px;height:124px;visibility:hidden}`}));

// as telas ficam prontas na memória antes da gravação: nenhuma aparece pela metade
window.preparaApp=(t,u)=>{TL=t;U=u};
window.chamaTelas=async l=>{ESPERA=new Map();for(const id of l)for(const f of[id,...(TL[id].menu?[id+'-menu']:[])]){const i=new Image;i.src=U+f+'.png';await i.decode();ESPERA.set(f,i)}};
const img=(f,x='')=>`<img decoding="sync" src="${U+f}.png"${x}>`,pc=id=>TL[id].w>=900,vis=id=>pc(id)?TL[id].h:720;
const tela=(id,y=0)=>`<div class="cam"><div style="transform:translateY(${-y}px)">${img(id)}</div>${TL[id].menu?img(id+'-menu',' class="men"'):''}</div>`;
// aparelho parado: x, y e largura da tela, sem a moldura
const parado=(id,x,y,w,c='')=>{const m=pc(id)?12:10,h=w*vis(id)/TL[id].w;return`<div class="apa ${pc(id)?'com2':'cel2'} ${c}" style="left:${x-m}px;top:${y-m}px;width:${w+2*m}px;height:${h+2*m}px;--t:200ms"><div class="tl">${tela(id)}</div></div>`};
const regiao=(id,al)=>{const t=TL[id],a=t.alvos[al];if(!a)throw new Error(`palco-app.js: a tela ${id} não tem o alvo ${al}`);const m=a[4]??6,x=Math.max(0,a[0]-m),y=Math.max(0,a[1]-m);return{x,y,w:Math.min(t.w,a[0]+a[2]+m)-x,h:Math.min(t.h,a[1]+a[3]+m)-y}};

tipos.capaapp=d=>['furo',`<div class="capa2"><div class="pla"><h1>${E(d[0])}</h1><p>${E(d[1])}</p></div></div><div class="ap">${d.slice(2).map((id,i)=>pc(id)?parado(id,i?740:76,318,440,'r'):parado(id,i?938:132,286,212,'r')).join('')}</div>`];

tipos.app=(d,s)=>{const q=T.cenas[at],dur=(q.fim-q.ini)*1000,P=[],antes=at&&V.c[at-1].k==='app'&&pc([V.c[at-1].d.q].flat(9)[0]);
 d.q.forEach((x,i)=>{const l=Array.isArray(x[0])?x:[x],a=s[i][0],n=(s[i][1]-a)/l.length;l.forEach((y,j)=>{const u=P[P.length-1];if(u&&u.id===y[0]&&u.al===y[1]&&!y[2])return;P.push({id:y[0],al:y[1],tq:y[2],a:a+j*n})})});P.forEach((p,i)=>p.z=P[i+1]?.a??dur);
 const c=pc(P[0].id),G=c?{col:596,x:40,y:126,w:516}:{col:430,x:72,y:26,w:292.5},topo=c&&d.t.length>25?146:98,sub=P.some(p=>TL[p.id].desenho),W=1280-G.col-72,H=608-topo-(sub?66:26),cx=G.col+(1280-G.col)/2;
 let cam='',foc='',con='',lup='',tq='',nota='';
 for(let i=0;i<P.length;){const id=P[i].id,t=TL[id],e=G.w/t.w,v=vis(id),pe=t.menu?84:6;let j=i,y=0,rol='',fim='';while(j<P.length&&P[j].id===id)j++;const t0=i?P[i].a-150:0;
  for(let k=i;k<j;k++){const p=P[k],r=regiao(id,p.al);let m=k===i?i?P[k].a+150:600:P[k].a-120;
   if(r.y<y+4||r.y+r.h>y+v-pe){const n=Math.max(0,Math.min(t.h-v,r.h>v-pe-20?r.y-8:r.y+r.h/2-(v-pe)/2));if(Math.abs(n-y)>3){rol+=`<div class="rol" style="--dy:${(y-n)*e}px;--t:${Math.round(m)}ms">`;fim+='</div>';y=n;m+=620}}
   const z=Math.min(W/r.w,H/r.h,2.6),w=r.w*z,h=r.h*z,lx=cx-w/2,ly=topo+(H-h)/2,X=G.x+r.x*e,Y=G.y+(r.y-y)*e,A=r.w*e,B=r.h*e,tt=`--t:${Math.round(m)}ms;--f:${Math.round(P[k+1]?P[k+1].a-130:dur+999)}ms`;
   foc+=`<div class="foc" style="left:${X-2}px;top:${Y-2}px;width:${A+4}px;height:${B+4}px;${tt}"></div>`;
   con+=`<svg class="con" viewBox="0 0 1280 608" style="${tt}"><path d="M${X+A+2} ${Y+4}L${lx+4} ${ly+12}V${ly+h-12}L${X+A+2} ${Y+B-4}z" fill="#b9260f" opacity=".13"/><path d="M${X+A+2} ${Y+4}L${lx+4} ${ly+12}M${X+A+2} ${Y+B-4}L${lx+4} ${ly+h-12}" stroke="#b9260f" stroke-width="2.500" opacity=".6"/></svg>`;
   lup+=`<div class="lup" style="left:${lx-5}px;top:${ly-5}px;width:${w+10}px;height:${h+10}px;${tt}">${img(id,` style="width:${t.w*z}px;left:${-r.x*z}px;top:${-r.y*z}px"`)}</div>`;
   if(p.tq){const a=t.alvos[p.tq===1?p.al:p.tq],gr=a[2]>90&&a[3]>60&&a[2]<a[3]*3.2,ax=a[2]>a[3]*3.2?a[0]+a[2]-a[3]*.75:a[0]+a[2]*(gr?.8:.5),ay=a[1]+a[3]*(gr?.74:.5),q=`--t:${Math.round(Math.max(m+500,p.z-900))}ms`;tq+=`<i class="toq" style="left:${G.x+ax*e}px;top:${G.y+(ay-y)*e}px;--d:46px;${q}"></i>`;if(ax>r.x&&ax<r.x+r.w&&ay>r.y&&ay<r.y+r.h)tq+=`<i class="toq" style="left:${lx+(ax-r.x)*z}px;top:${ly+(ay-r.y)*z}px;--d:86px;${q}"></i>`}}
  cam+=`<div class="cam${i?' muda':''}" style="--t:${Math.round(t0)}ms">${rol}${img(id)}${fim}${t.menu?img(id+'-menu',' class="men"'):''}</div>`;if(t.desenho)nota+=`<p class="sub con" style="left:${G.col+36}px;--t:${Math.round(t0)}ms;--f:${Math.round(P[j]?P[j].a-130:dur+999)}ms">Desenho simplificado: os nomes podem mudar um pouco.</p>`;i=j}
 const m=c?12:10,h=G.w*vis(P[0].id)/TL[P[0].id].w;
 return['app',`<div class="ap"><div class="apa ${c?'com2':'cel2'}${antes===c?'':' r'}" style="left:${G.x-m}px;top:${G.y-m}px;width:${G.w+2*m}px;height:${h+2*m}px;--t:100ms"><div class="tl">${cam}</div></div>${foc}${con}${lup}${tq}<h2 class="tit" style="left:${G.col+36}px">${E(d.t)}</h2>${nota}</div><style>.cena.app:last-child{--col:${G.col}px}</style>`]};

tipos.dois=(d,s)=>{const t=i=>st(s[Math.min(i,s.length-1)][0]);
 return['doi',`<div class="ap"><h2 class="tit r" style="left:60px;right:60px;text-align:center;--t:100ms">${E(d.t)}</h2>${parado(d.a[0],96,118,218,'r')}${parado(d.b[0],772,170,412,'r')}<p class="nap" style="left:60px;width:290px;top:540px">${E(d.a[1])}</p><p class="nap" style="left:760px;width:436px;top:500px">${E(d.b[1])}</p>
 <svg class="lig" viewBox="0 0 1280 608"><path pathLength="1" d="M352 236H716" stroke="#b9260f" ${t(2)}/><path class="pon" d="M694 214l24 22-24 22" stroke="#b9260f" ${st(s[2][0]+600)}/>${s[3]?`<path pathLength="1" d="M376 420H716" stroke="#1b1a17" ${t(3)}/><path class="pon" d="M374 398l-24 22 24 22M694 398l24 22-24 22" stroke="#1b1a17" ${st(s[3][0]+600)}/>`:''}</svg>
 <p class="eti r" style="left:350px;width:376px;top:128px;--t:${s[2][0]+250|0}ms">${E(d.ida[0])}<small>${E(d.ida[1])}</small></p>${s[3]?`<p class="eti r" style="left:350px;width:376px;top:312px;--t:${s[3][0]+250|0}ms">${E(d.volta[0])}<small>${E(d.volta[1])}</small></p>`:''}</div>`]};

tipos.dica=d=>['dic',`<svg class="env2" viewBox="0 0 1280 608"><path d="M190 350L640 96l450 254z" fill="#eef6f2" stroke="#10302a" stroke-width="6" stroke-linejoin="round"/></svg><div class="not" ${st(250)}><span>${E(d[0])}</span></div><svg class="env2" viewBox="0 0 1280 608"><path d="M190 348l450 138 450-138v300H190z" fill="#fff" stroke="#10302a" stroke-width="6" stroke-linejoin="round"/></svg><p class="rot">Do jeito certo</p>`];

// duas pessoas no mesmo vídeo: o rosto troca com a cena. #av2 só aparece na capa
document.querySelector('#rod').insertAdjacentHTML('beforeend','<svg id="av2" viewBox="0 0 120 120"></svg>');
const carrega0=window.carrega,quadro0=window.quadro;
window.carrega=(v,t,f)=>{carrega0({...v,dono:v.v},t,f);const o=v.c.map(c=>c.v).find(x=>x&&x!==v.v);document.querySelector('#av2').innerHTML=o?av[o](0,0):''};
window.quadro=t=>{const i=T.cenas.findIndex(c=>t<c.fim),c=V.c[i<0?V.c.length-1:i];V.v=c.v||V.dono||V.v;return quadro0(t)};
})();
