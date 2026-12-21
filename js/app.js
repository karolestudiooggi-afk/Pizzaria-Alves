{
const $=i=>document.getElementById(i),all=s=>[...document.querySelectorAll(s)],R=v=>'R$ '+v.toFixed(2).replace('.',','),cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),ez=t=>t*t*(3-2*t);
const nz=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const doce=f=>/chocolate|goiabada|doce de leite/i.test(f.d);
const im=n=>{const t=TOP.find(t=>t.n===n);if(t)return t.im;if(/Chocolate|Prest|Paçoca/.test(n))return'prestigio';if(/Calab|Baiana|Nordest|Caipira/.test(n))return'calabresa';if(/Frango|Franb|Crocante/.test(n))return'frango';return'mussarela'};

/* Pedido */
let S={i:[],o:''};try{const s=JSON.parse(localStorage.getItem('alves'));if(s&&Array.isArray(s.i))S=s}catch{}
const keep=()=>{try{localStorage.setItem('alves',JSON.stringify(S))}catch{}};
let tt;const toast=m=>{$('to').textContent=m;$('to').classList.add('on');clearTimeout(tt);tt=setTimeout(()=>$('to').classList.remove('on'),2200)};
const put=(n,p,x=[])=>{const k=n+'|'+x.join();const e=S.i.find(i=>i.k===k);e?e.q++:S.i.push({k,n,p,x,q:1});draw();toast(n+' no pedido')};
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
function draw(){
 const q=S.i.reduce((a,i)=>a+i.q,0),t=S.i.reduce((a,i)=>a+i.q*i.p,0);
 all('[data-n]').forEach(e=>e.textContent=q);
 all('[data-order]').forEach(e=>{const full=e.dataset.order==='full';
  e.innerHTML=`<div class="oh"><h3>Seu pedido</h3><span>${q===1?'1 item':q+' itens'}</span></div>`+(S.i.map((i,k)=>`<div class="it"><img src="img/${/Guaran/.test(i.n)?'logo':im(i.n)}.webp" alt=""><div><b>${esc(i.n)}</b>${i.x.length?`<small>+ ${esc(i.x.join(', '))}</small>`:''}</div><div class="qt"><button data-k="${k}" data-v="-1" aria-label="Tirar um">−</button><b>${i.q}</b><button data-k="${k}" data-v="1" aria-label="Pôr mais um">+</button></div><strong>${R(i.q*i.p)}</strong></div>`).join('')||'<p class="em">Nenhuma pizza na caixa ainda.</p>')+
  (S.i.length?`<div class="su"><span>Subtotal</span><span>${R(t)}</span></div>`+(full?'':'<button class="go" data-cart>Finalizar pedido</button>'):full?'':'<a class="go" href="#sabores">Escolher um sabor</a>')});
 $('wa').href=`https://wa.me/${ZAP}?text=`+encodeURIComponent('Olá! Quero fazer um pedido:\n'+S.i.map(i=>`${i.q}x ${i.n}${i.x.length?' (+ '+i.x.join(', ')+')':''} - ${R(i.q*i.p)}`).join('\n')+`\nSubtotal: ${R(t)}`+(S.o?`\n\nDetalhes: ${S.o}`:''));
 $('wa').style.display=S.i.length?'':'none';
 const D=['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'];
 $('re').innerHTML='<h3>PIZZARIA ALVES</h3><p style="text-align:center;color:inherit;font-weight:400">Delivery em Aracaju</p><hr>'+(S.i.map(i=>`<div><span>${i.q} x ${esc(i.n)}</span><span>${(i.q*i.p).toFixed(2).replace('.',',')}</span></div>`).join('')||'<div><span>Pizza grande</span><span>desde 40,00</span></div>')+(S.i.length?`<div class="t"><span>SUBTOTAL</span><span>${R(t)}</span></div>`:'')+'<hr>'+HORAS.map((h,i)=>`<div><span>${D[i]}</span><span>${h?h[0]+'h às '+h[1]+'h':'fechado'}</span></div>`).join('')+'<hr><div style="justify-content:center"><a href="https://wa.me/'+ZAP+'">(79) 99823-2379</a></div><div style="justify-content:center"><a href="https://www.instagram.com/pizzariaalves_/">@pizzariaalves_</a></div>';
 keep()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(b){const i=S.i[b.dataset.k];i.q+=+b.dataset.v;if(i.q<1)S.i.splice(b.dataset.k,1);draw();return}
 if(e.target.closest('[data-cart]')){$('dl').showModal();return}
 const p=e.target.closest('[data-p]');if(p){const f=F.find(f=>f.n===p.dataset.p);put(f.n,f.p)}});
$('x0').onclick=()=>$('dl').close();$('dl').onclick=e=>{if(e.target===$('dl'))$('dl').close()};
$('gu').onclick=()=>put('Guaraná Antarctica 1 L',8);$('obs').value=S.o||'';$('obs').oninput=e=>{S.o=e.target.value;draw()};

/* Abertura */
{const n=new Date(new Date().toLocaleString('en-US',{timeZone:'America/Maceio'})),d=n.getDay(),h=n.getHours(),t=HORAS[d];let m;
 if(t&&h>=t[0]&&h<t[1])m=`Aberto agora, até as ${t[1]}h`;else if(t&&h<t[0])m=`Abre hoje às ${t[0]}h`;else for(let i=1;i<8;i++){const g=HORAS[(d+i)%7];if(g){m=`Abre ${i===1?'amanhã':['domingo','segunda','terça','quarta','quinta','sexta','sábado'][(d+i)%7]} às ${g[0]}h`;break}}
 $('ab').textContent=m;$('kick').textContent=m+(innerWidth<600?'':' · pizza grande, 8 fatias')}

/* Vitrine */
let H=0;const AN=[-54,-19,19,54];
$('ring').innerHTML=`<circle cx="500" cy="500" r="440" fill="none" stroke="#f8eedb88" stroke-width="2"/><g id="dot"><circle cx="500" cy="60" r="11" fill="#f8eedb" stroke="#f8eedb55" stroke-width="10"/></g>`+TOP.map((t,i)=>`<text data-h="${i}" x="500" y="30" text-anchor="middle" transform="rotate(${AN[i]} 500 500)">${t.s||t.n}</text>`).join('');
const again=e=>{e.style.animation='none';e.offsetWidth;e.style.animation=''};
function hero(i,first){H=(i+4)%4;const t=TOP[H],s=t.s||t.n;document.querySelector('.hero').style.setProperty('--c',t.c);
 $('hn').setAttribute('aria-label',t.n);$('hn').innerHTML=[...s].map((c,k)=>c===' '?' ':`<span aria-hidden="true" style="--i:${k};--r:${[-4,3,-2,5,-3][k%5]}deg;--y:${[0,.05,-.03,.04,0][k%5]}em">${c}</span>`).join('');
 $('hn').style.fontSize=s.length>11?'clamp(38px,min(8.2vw,13svh),118px)':'';
 $('hp').src=`img/${t.im}.webp`;$('hp').alt='Pizza '+t.n+' vista de cima';$('s1').src=`img/i_${t.a}.webp`;$('s2').src=`img/i_${t.b}.webp`;$('pz').src=$('hp').src;
 if(!first)['hp','s1','s2'].forEach(k=>again($(k)));
 $('dot').style.transform=`rotate(${AN[H]}deg)`;all('[data-h]').forEach((e,k)=>e.classList.toggle('on',k===H));
 $('prev').firstChild.src=`img/${TOP[(H+3)%4].im}.webp`;$('next').firstChild.src=`img/${TOP[(H+1)%4].im}.webp`;
 $('ho').children[0].textContent='R$ '+t.p;$('ho').children[1].textContent='Pedir '+(innerWidth<400?'esta':s)}
hero(0,1);$('prev').onclick=()=>hero(H-1);$('next').onclick=()=>hero(H+1);$('ho').onclick=()=>put(TOP[H].n,TOP[H].p);
$('ring').onclick=e=>{const h=e.target.closest('[data-h]');if(h)hero(+h.dataset.h)};
{const h=document.querySelector('.hero');let x;h.addEventListener('pointerdown',e=>x=e.clientX);h.addEventListener('pointerup',e=>{const d=e.clientX-x;if(Math.abs(d)>50)hero(H+(d<0?1:-1))});h.addEventListener('dragstart',e=>e.preventDefault());h.addEventListener('keydown',e=>{if(e.key==='ArrowRight')hero(H+1);if(e.key==='ArrowLeft')hero(H-1)})}

/* Troca automática: para com o mouse em cima, com a aba escondida ou fora da tela; recomeça a contar depois de um toque */
{const TEMPO=4500,h=document.querySelector('.hero');let t,over=false;
 TOP.forEach(x=>[x.im,'i_'+x.a,'i_'+x.b].forEach(n=>{new Image().src=`img/${n}.webp`}));
 const stop=()=>clearInterval(t),go=()=>{stop();if(!matchMedia('(prefers-reduced-motion:reduce)').matches)t=setInterval(()=>{if(over||document.hidden||$('dl').open||scrollY>innerHeight*.6)return;$('hn').setAttribute('aria-live','off');hero(H+1)},TEMPO)};
 h.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')over=true});h.addEventListener('pointerleave',()=>over=false);
 h.addEventListener('focusin',e=>{if(e.target.matches(':focus-visible'))over=true});h.addEventListener('focusout',()=>over=false);
 ['pointerdown','pointerup','keydown'].forEach(e=>h.addEventListener(e,()=>{$('hn').setAttribute('aria-live','polite');go()}));go()}

/* Pratos */
const rim=(k,c)=>{let o='';if(k===0)for(let i=0;i<26;i++)o+=`<path transform="rotate(${i*360/26} 150 150)" d="M139 32v-13h21v17h-12v-8" fill="none" stroke="${c}" stroke-width="4.5"/>`;
 if(k===2)for(let i=0;i<30;i++)o+=`<circle transform="rotate(${i*12} 150 150)" cx="150" cy="27" r="${i%2?3:7}" fill="${c}"/>`;
 if(k===1||k===3){const n=k===1?36:22,s=k===1?2:12;let d='';for(let i=0;i<=n*s;i++){const a=i/(n*s)*2*Math.PI,r=k===1?(i%2?131:114):122+9*Math.sin(a*n);d+=(i?'L':'M')+(150+r*Math.cos(a)).toFixed(1)+' '+(150+r*Math.sin(a)).toFixed(1)}o=`<path d="${d}Z" fill="none" stroke="${c}" stroke-width="5.5" stroke-linejoin="round"/>`}return o};
$('pl').innerHTML=TOP.map((t,i)=>`<article><div class="pt"><svg viewBox="0 0 300 300" aria-hidden="true"><circle cx="150" cy="150" r="148" fill="${t.bg}" stroke="#0002" stroke-width="2"/>${rim(i,t.r)}<circle cx="150" cy="150" r="104" fill="#e9e2d6"/><circle cx="150" cy="152" r="101" fill="#fffdf8"/></svg><img src="img/${t.im}.webp" alt="" loading="lazy"></div><h3>${t.n}</h3><p>${t.d}</p><button class="pill" data-p="${t.n}"><span>R$ ${t.p}, pedir</span><i>›</i></button></article>`).join('');

/* Cardápio */
const FI={Todos:()=>1,Calabresa:f=>/calabresa/i.test(f.n+f.d),Frango:f=>/frango|franbacon/i.test(f.n+f.d),'Carne do sol e charque':f=>/carne do sol|charque/i.test(f.n+f.d),Bacon:f=>/bacon/i.test(f.n+f.d),'Sem carne':f=>!/calabresa|frango|carne|charque|bacon|presunto|atum/i.test(f.n+f.d),Doces:doce};let fk='Todos',more=false;
$('fi').innerHTML=Object.keys(FI).map(k=>`<button aria-pressed="${k===fk}">${k}</button>`).join('');
function list(){const q=nz($('q').value.trim()),L=F.filter(f=>FI[fk](f)&&nz(f.n+' '+f.d).includes(q)),V=more?L:L.slice(0,12);
 $('li').innerHTML=V.map(f=>`<li><div><b>${f.n}</b>${f.d?`<small>${f.d}</small>`:''}</div><em>R$ ${f.p}</em><button data-p="${f.n}" aria-label="Adicionar ${f.n}">+</button></li>`).join('')||'<li style="display:block">Nenhum sabor com esse nome. Tente um ingrediente, como milho ou catupiry.</li>';
 $('mo').hidden=L.length<=12;$('mo').style.display=L.length<=12?'none':'';$('mo').children[0].textContent=more?'Mostrar menos':`Ver os ${L.length} sabores`;$('mo').children[1].textContent=more?'−':'+'}
$('fi').onclick=e=>{const b=e.target.closest('button');if(!b)return;fk=b.textContent;more=false;[...$('fi').children].forEach(c=>c.setAttribute('aria-pressed',c===b));list()};$('q').oninput=()=>{more=false;list()};$('mo').onclick=()=>{more=!more;list();if(!more)$('q').scrollIntoView({block:'center'})};

/* Preparo */
const ST=[['Farinha','Primeiro ela, espalhada na tábua pra massa não grudar.','p0'],['Massa','Uma bola macia, no tamanho certo de uma pizza grande.','p1'],['Abrir','Do centro pra fora, deixando a borda mais alta.','p2'],['Molho','Molho de tomate em espiral, até perto da borda.','p3'],['Mussarela','A base de todos os sabores da casa, das salgadas às doces.','p4'],['Recheio','Aqui, calabresa. Podia ser frango, charque ou carne do sol.','p5'],['Forno','Até a borda dourar e o queijo borbulhar.','oven'],['Fatias','Oito fatias, prontas pra dividir. Ou não.','calabresa']];
$('sp').innerHTML=ST.map(s=>`<li><span>${s[2]==='oven'?'<svg><use href="#oven"/></svg>':`<img src="img/${s[2]}.webp" alt="">`}</span>${s[0]}</li>`).join('');
const slices=e=>{e.innerHTML=Array.from({length:8},(_,i)=>{const p=a=>`${50+75*Math.cos(a)}% ${50+75*Math.sin(a)}%`,a=i*Math.PI/4;return`<i style="clip-path:polygon(50% 50%,${p(a)},${p(a+Math.PI/4)})"></i>`}).join('')};
const gap=(e,g,out=0)=>[...e.children].forEach((c,i)=>{const a=(i+.5)*Math.PI/4,k=g+(i===1?out:0);c.style.transform=`translate(${Math.cos(a)*k}%,${Math.sin(a)*k}%)`});
$('lay').innerHTML=[0,1,2,3,4,5].map(i=>`<img src="img/p${i}.webp" alt="" style="opacity:0">`).join('')+'<div class="sl" style="opacity:0"></div>';slices($('lay').lastChild);slices($('bp'));gap($('bp'),1);
const LY=[...$('lay').children];let cs=-1;
function method(p){const v=p*8,i=cl(Math.floor(v),0,7);if(i!==cs){cs=i;$('tx').innerHTML=`<h3>${ST[i][0]}</h3><p>${ST[i][1]}</p>`;again($('tx'));[...$('sp').children].forEach((l,k)=>{l.classList.toggle('d',k<=i);l.classList.toggle('c',k===i)})}
 const e=k=>ez(cl((v-k+.12)/.5)),L=(k,o,t,c)=>{LY[k].style.opacity=o;LY[k].style.transform=t||'';LY[k].style.clipPath=c||''};
 L(0,v<.3||v<2.6?1:cl(3.2-v),`scale(${.8+.25*ez(cl(v*2+.5))})`);
 L(1,e(1)*(1-e(2)),`translateY(${-90*(1-e(1))}%) scale(${1+.35*e(2)})`);L(2,e(2)&&v<3.6?cl(e(2)*2):0,`scale(${.6+.4*e(2)})`);
 L(3,e(3)?1:0,'',e(3)<1?`circle(${e(3)*52}%)`:'');L(4,e(4),`scale(${1.35-.35*e(4)})`);L(5,e(5),`translateY(${-40*(1-e(5))}%) scale(${1.25-.25*e(5)})`);
 const o=ez(cl((v-5.85)/.25))*(1-ez(cl((v-6.9)/.2)));$('ov').style.opacity=o;$('bs').style.opacity=1-o;$('lay').style.opacity=1-o;
 const w=cl((v-6.05)/.8),z=Math.sin(w*Math.PI);$('oi').src=w<.5?'img/p5.webp':'img/calabresa.webp';$('oi').style.transform=`translateY(${(1-z)*46-8}%) scale(${1-.38*z},${.42-.18*z})`;document.querySelector('.pe').style.transform=`translateY(${(1-z)*150-22}%) scale(${1-.38*z})`;
 if(v>6.6){LY.slice(0,6).forEach(l=>l.style.opacity=0);LY[6].style.opacity=1}else LY[6].style.opacity=0;const g=ez(cl((v-7.15)/.35));gap(LY[6],g*2.6,ez(cl((v-7.5)/.4))*13)}

/* Caixa */
function box(p){const a=ez(cl(p/.38)),b=ez(cl((p-.42)/.32)),c=ez(cl((p-.78)/.1));$('bp').style.transform=`translateZ(${6+(1-a)*420}px) rotate(${(1-a)*-90}deg)`;$('bp').style.opacity=cl(a*4);$('lid').style.transform=`translateZ(14px) rotateX(${112*(1-b)}deg)`;$('sea').style.opacity=c;$('sea').style.transform=`scale(${2.4-1.4*c}) rotate(${-14*c}deg)`}

/* Rolagem */
let rq=0;const pr=e=>{const r=e.getBoundingClientRect();return cl(-r.top/(r.height-innerHeight))};const mt=$('preparo'),bx=$('caixa');
const tick=()=>{rq=0;$('pa').classList.toggle('on',scrollY>innerHeight*.72);method(pr(mt));box(pr(bx))};addEventListener('scroll',()=>{rq||=requestAnimationFrame(tick)},{passive:true});

/* Turbine */
const on=new Set(),xb=x=>`<button class="ex" data-x="${x[0]}" aria-pressed="false"><img src="img/i_${x[0]}.webp" alt=""><span>${x[1]}<small>+ R$ ${x[2]},00</small></span></button>`;
$('xl').innerHTML=X.slice(0,6).map(xb).join('');$('xr').innerHTML=X.slice(6).map(xb).join('');$('sel').innerHTML=F.map(f=>`<option value="${f.n}">${f.n}, R$ ${f.p}</option>`).join('');
const cur=()=>{const f=F.find(f=>f.n===$('sel').value),x=X.filter(x=>on.has(x[0]));return{f,x,t:f.p+x.reduce((a,b)=>a+b[2],0)}};
const btn=()=>{const c=cur();$('add').textContent=`Pôr no pedido, ${R(c.t)}`;$('mbs').src=`img/${im(c.f.n)}.webp`};
function wires(){const s=$('ww'),g=$('tg').getBoundingClientRect(),m=$('mz').getBoundingClientRect();if(getComputedStyle(s).display==='none')return;s.setAttribute('viewBox',`0 0 ${g.width} ${g.height}`);const cx=m.left-g.left+m.width/2,cy=m.top-g.top+m.height/2,r=m.width*.46;
 s.innerHTML=all('.ex').map((b,i)=>{const q=b.getBoundingClientRect(),l=i<6,x=(l?q.right:q.left)-g.left+(l?4:-4),y=q.top-g.top+q.height/2,k=l?-1:1,n=l?6:5,j=l?i:i-6,a=(j-(n-1)/2)*.42,ex=cx+k*Math.cos(a)*r,ey=cy+Math.sin(a)*r,mx=(x+ex)/2,my=(y+ey)/2+(j%2?-26:22);
  let d=`M${x} ${y}Q${mx} ${my} ${ex} ${ey}`;if(j%3===1)d=`M${x} ${y}Q${mx-k*-6} ${my} ${mx} ${my}c${-k*16} -6 ${-k*10} -26 ${-k*0} -22s${-k*6} 24 ${-k*8} 22Q${(mx+ex)/2} ${my} ${ex} ${ey}`;
  const t=Math.atan2(ey-(j%3===1?my:my),ex-(j%3===1?(mx+ex)/2:mx)),h=u=>`${ex-13*Math.cos(t+u)} ${ey-13*Math.sin(t+u)}`;return`<path class="${on.has(b.dataset.x)?'o':''}" d="${d}M${h(.5)}L${ex} ${ey}L${h(-.5)}"/>`}).join('')}
$('tg').onclick=e=>{const b=e.target.closest('[data-x]');if(!b)return;const k=b.dataset.x;if(on.delete(k))$('L_'+k).remove();else{on.add(k);const i=new Image();i.id='L_'+k;i.className='x';i.alt='';i.src=`img/x_${k}.webp`;$('mz').append(i)}b.setAttribute('aria-pressed',on.has(k));btn();wires()};
$('sel').onchange=btn;$('add').onclick=()=>{const c=cur();put(c.f.n,c.t,c.x.map(x=>x[1]));[...on].forEach(k=>$('L_'+k).remove());on.clear();all('.ex').forEach(b=>b.setAttribute('aria-pressed',false));btn();wires()};

/* Atalhos */
{const W=[['Pedir','#p',1],['Sabores','#sabores'],['Preparo','#preparo'],['Turbine','#turbine'],['Digital','https://alves.cardapio.top',1],['Caixa','#caixa'],['Instagram','https://www.instagram.com/pizzariaalves_/'],['WhatsApp','https://wa.me/'+ZAP]];
 $('wh').innerHTML='<circle cx="150" cy="150" r="146" fill="none" stroke="#6d1a17" stroke-width="3"/>'+W.map((w,i)=>{const a=(i*45-112.5)*Math.PI/180,b=a+Math.PI/4,m=a+Math.PI/8,P=(r,t)=>(150+r*Math.cos(t)).toFixed(1)+' '+(150+r*Math.sin(t)).toFixed(1);return`<a href="${w[1]}" class="${w[2]?'h':''}" ${w[1]==='#p'?'data-cart':''}><path d="M150 150L${P(138,a)}A138 138 0 0 1 ${P(138,b)}Z"/><text x="${150+97*Math.cos(m)}" y="${154+97*Math.sin(m)}">${w[0]}</text></a>`}).join('')+'<circle cx="150" cy="150" r="22" fill="#d4995c" stroke="#6d1a17" stroke-width="2"/>';
 $('wh').addEventListener('click',e=>{if(e.target.closest('[data-cart]'))e.preventDefault()})}
draw();list();btn();tick();const wr=new ResizeObserver(()=>{wires();tick()});wr.observe($('tg'));
}
