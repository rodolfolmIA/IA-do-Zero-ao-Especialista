// TESTES DA MARCA DAS TELAS: o selo dos vídeos do aplicativo ignora o ruído do navegador e pega qualquer mudança de verdade. Rode: node kit/marca.teste.js
// As imagens são inventadas aqui mesmo. O sorteio é sempre o mesmo, para o resultado não mudar de um dia para o outro.
const zlib=require('zlib'),fs=require('fs'),os=require('os'),path=require('path'),{pontos,marcaDe,igual}=require('./filme.js');
let n=0;const ruim=[],ok=(c,m)=>{n++;if(!c)ruim.push(m)};
let s=20261227;const sorte=k=>{s=(s*1103515245+12345)%2147483648;return Math.floor(s/2147483648*k)};
const W=300,H=200,cor=(o,x,y,v,c=3)=>{for(let k=0;k<c;k++)o[(y*W+x)*c+k]=Array.isArray(v)?v[k]:v};

/* ---------- uma tela inventada: fundo, faixa, degradê, letras e um círculo de borda suave ---------- */
const tela=()=>{const o=Buffer.alloc(W*H*3);for(let y=0;y<H;y++)for(let x=0;x<W;x++)cor(o,x,y,y<30?[16,48,42]:x>240?[200-(y>>1),190,180-(x>>3)]:[211,232,223]);
  for(let l=0;l<9;l++)for(let x=14;x<220;x+=9)if((x*7+l*13)%5)for(let y=0;y<11;y++)for(let i=0;i<5;i++)if((i+y+l)%3)cor(o,x+i,42+l*17+y,[16,48,42]);
  for(let y=-22;y<=22;y++)for(let x=-22;x<=22;x++){const d=Math.hypot(x,y),f=Math.max(0,Math.min(1,21-d));if(f){const p=((172+y)*W+268+x)*3,c=[255,200,37];for(let k=0;k<3;k++)o[p+k]=Math.round(o[p+k]*(1-f)+c[k]*f)}}return o};
const base=tela(),m=o=>[ 'medidas',marcaDe({w:W,h:H,n:3,o})],certa=m(base);
ok(igual(certa,m(tela())),'a mesma tela precisa ter a mesma marca');

/* ---------- ruído: um nível de cor em até doze pontos, em qualquer lugar ---------- */
let falhou=0;for(let t=0;t<250;t++){const o=Buffer.from(base);for(let i=0;i<4+t%9;i++){const p=sorte(W*H*3);o[p]=Math.max(0,Math.min(255,o[p]+(sorte(2)?1:-1)))}if(!igual(certa,m(o)))falhou++}
ok(falhou<=2,`ruído do navegador mudou a marca em ${falhou} de 250 vezes`);

/* ---------- mudança de verdade: sempre aparece ---------- */
const muda=(nome,vezes,f)=>{let passou=0;for(let t=0;t<vezes;t++){const o=Buffer.from(base);f(o,t);if(!o.equals(base)&&igual(certa,m(o)))passou++}ok(!passou,`${nome}: a marca não mudou em ${passou} de ${vezes} vezes`)};
muda('um traço de letra a mais',120,(o,t)=>{const x=10+sorte(200),y=34+sorte(140);for(let j=0;j<10;j++)for(let i=0;i<3;i++)cor(o,x+i,y+j,t%2?[190,38,18]:[255,255,255])});
muda('uma linha de texto que desceu um ponto',9,(o,t)=>{const y0=42+t*17;for(let y=y0+11;y>=y0;y--)for(let x=14;x<220;x++)cor(o,x,y,[...base.subarray(((y-1)*W+x)*3,((y-1)*W+x)*3+3)])});
muda('um botão de outra cor',40,(o,t)=>{const x=10+sorte(180),y=34+sorte(120);for(let j=0;j<18;j++)for(let i=0;i<40;i++)cor(o,x+i,y+j,[255,200,37])});
muda('o fundo um pouco mais claro',1,o=>{for(let y=30;y<H;y++)for(let x=0;x<240;x++)if(o[(y*W+x)*3]===211)cor(o,x,y,[235,245,240])});
{const o=marcaDe({w:W,h:H-4,n:3,o:base.subarray(0,W*(H-4)*3)});ok(!igual(certa,['medidas',o]),'tela mais curta precisa ter outra marca')}
ok(!igual(certa,['outras medidas',certa[1]]),'alvo em outro lugar precisa mudar a marca');
ok(!igual(certa,[...certa,certa[1]]),'tela que ganhou o menu de baixo precisa mudar a marca');
for(const x of[undefined,null,'0123456789ab'])ok(!igual(x,certa)&&!igual(certa,x),'selo de antes, em outro formato, conta como mudança');

/* ---------- a leitura do PNG, com os cinco filtros, com e sem transparência ---------- */
const crc=d=>{let c=~0;for(const x of d){c^=x;for(let k=0;k<8;k++)c=c&1?c>>>1^0xEDB88320:c>>>1}return~c>>>0};
const pedaco=(t,d)=>{const c=Buffer.concat([Buffer.from(t,'latin1'),d]),a=Buffer.alloc(4),z=Buffer.alloc(4);a.writeUInt32BE(d.length);z.writeUInt32BE(crc(c));return Buffer.concat([a,c,z])};
const png=(w,h,c,o)=>{const l=w*c,r=Buffer.alloc((l+1)*h);for(let y=0;y<h;y++){const f=y%5;r[y*(l+1)]=f;for(let x=0;x<l;x++){const e=x>=c?o[y*l+x-c]:0,u=y?o[(y-1)*l+x]:0,k=x>=c&&y?o[(y-1)*l+x-c]:0,p=e+u-k,pe=Math.abs(p-e),pu=Math.abs(p-u),pk=Math.abs(p-k);r[y*(l+1)+1+x]=o[y*l+x]-[0,e,u,(e+u)>>1,pe<=pu&&pe<=pk?e:pu<=pk?u:k][f]}}
  const i=Buffer.alloc(13);i.writeUInt32BE(w,0);i.writeUInt32BE(h,4);i[8]=8;i[9]=c===3?2:6;const z=zlib.deflateSync(r);return Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),pedaco('IHDR',i),pedaco('IDAT',z.subarray(0,40)),pedaco('IDAT',z.subarray(40)),pedaco('IEND',Buffer.alloc(0))])};
{const pasta=fs.mkdtempSync(path.join(os.tmpdir(),'marca-'));for(const c of[3,4]){const w=61,h=43,o=Buffer.alloc(w*h*c);for(let i=0;i<o.length;i++)o[i]=i%7?sorte(256):128;const f=path.join(pasta,c+'.png');fs.writeFileSync(f,png(w,h,c,o));const r=pontos(f);ok(r.w===w&&r.h===h&&r.n===c&&r.o.equals(o),`leitura de PNG com ${c} canais`)}fs.rmSync(pasta,{recursive:true})}

module.exports={n,ruim};
if(require.main===module){ruim.forEach(x=>console.log('ERRADO: '+x));console.log(`Marca das telas: ${n-ruim.length} conferências certas, ${ruim.length} erradas.`);process.exit(ruim.length?1:0)}
