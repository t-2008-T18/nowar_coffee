/* NOWAR CAFÉ — shared JS */
const BRANCHES=[
 {name:'الفرع الأول',addr:'الرمثا · بعد سعيد مول 300م · بجانب بلانت دونت',phone:'0789889375',intl:'962789889375',img:'img/br1.webp',map:'https://maps.app.goo.gl/p6zHBmGjWYR3WDqa9'},
 {name:'الفرع الثاني',addr:'الرمثا · طريق بشرى · مقابل قصر أبو حسان',phone:'0788080667',intl:'962788080667',img:'img/br2.webp',map:'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent('الرمثا طريق بشرى مقابل قصر أبو حسان نوار كافيه')}
];
const FB='https://www.facebook.com/NowarCafe/?locale=ar_AR',IG='https://www.instagram.com/nowar.coffee/';
const MGMT=[{name:'نضال الزعبي',phone:'0795843039'},{name:'نوار الروسان',phone:'0795199124'}];
const RAMTHA={lat:32.5556,lng:35.9981};
/* دفع كليك: اكتب اسم الـ CliQ (Alias) أو رقمه هنا ليظهر للزبائن، واتركه فاضي لإخفاء الخيار */
const CLIQ_ALIAS='';

const Cart={
 items:(()=>{try{return JSON.parse(localStorage.getItem('nowar_cart')||'[]')}catch(e){return[]}})(),
 save(){try{localStorage.setItem('nowar_cart',JSON.stringify(this.items))}catch(e){}},
 add(it){const e=this.items.find(i=>i.id===it.id);e?e.qty++:this.items.push({...it,qty:1});this.save();this.badge();toast('أُضيف للسلة ✓')},
 qty(id,d){const it=this.items.find(i=>i.id===id);if(!it)return;it.qty+=d;if(it.qty<1)this.items=this.items.filter(i=>i.id!==id);this.save();this.badge()},
 total(){return this.items.reduce((s,i)=>s+i.price*i.qty,0)},
 count(){return this.items.reduce((s,i)=>s+i.qty,0)},
 badge(){const c=this.count();document.querySelectorAll('.cc').forEach(b=>{b.textContent=c;b.classList.toggle('v',c>0)});if(window.onCart)onCart()}
};
function toast(m){let t=document.getElementById('toast');if(!t){t=document.createElement('div');t.id='toast';t.className='toast';document.body.appendChild(t)}
 t.textContent=m;t.classList.add('s');clearTimeout(t._t);t._t=setTimeout(()=>t.classList.remove('s'),2200)}

(function(){
 const pg=(location.pathname.split('/').pop()||'index.html').toLowerCase();
 const L=[['index.html','الرئيسية','🏠'],['menu.html','المنيو','☕'],['contact.html','تواصل','📞']];
 const on=h=>h===pg?'on':'';
 const top=document.getElementById('top');
 if(top)top.outerHTML=`<header class="tb"><div class="wrap">
  <a class="tb-logo" href="index.html"><img src="img/logo.webp" alt="" width="38" height="38"><span>نوار</span></a>
  <nav class="tb-links" id="tl">${L.map(([h,t])=>`<a href="${h}" class="${on(h)}">${t}</a>`).join('')}<a href="cart.html" class="${on('cart.html')}">السلة</a></nav>
  <div class="tb-r"><a class="tb-cart" href="cart.html" aria-label="السلة">🛒<b class="cc"></b></a>
  <button class="tb-burger" id="bg" type="button" aria-label="القائمة"><i></i><i></i><i></i></button></div></div></header>`;
 const bg=document.getElementById('bg'),tl=document.getElementById('tl');
 if(bg&&tl){const set=o=>{tl.classList.toggle('o',o);bg.classList.toggle('o',o)};
  bg.addEventListener('click',e=>{e.stopPropagation();set(!tl.classList.contains('o'))});
  document.addEventListener('click',e=>{if(!tl.contains(e.target))set(false)});
  tl.addEventListener('click',e=>{if(e.target.closest('a'))set(false)})}
 const ft=document.getElementById('ft');
 if(ft)ft.outerHTML=`<footer class="ft"><b>نوار كافيه</b><div>مفتوح 24 ساعة · الرمثا، الأردن</div>
  <div class="sc"><a href="${FB}" target="_blank" rel="noopener" aria-label="فيسبوك">f</a><a href="${IG}" target="_blank" rel="noopener" aria-label="انستغرام">IG</a><a href="https://wa.me/${BRANCHES[0].intl}" target="_blank" rel="noopener" aria-label="واتساب">WA</a></div>
  <small id="cp">© ${new Date().getFullYear()} نوار كافيه</small><small>Designed by TURKYEH_KAMAL</small></footer>`;
 const cp=document.getElementById('cp');
 if(cp){let n=0,t;cp.addEventListener('click',()=>{n++;clearTimeout(t);t=setTimeout(()=>n=0,2000);if(n>=5){n=0;location.href='login.html'}})}
 const bn=document.createElement('nav');bn.className='bn';
 bn.innerHTML=`<a href="index.html" class="${on('index.html')}"><span>🏠</span>الرئيسية</a><a href="menu.html" class="${on('menu.html')}"><span>☕</span>المنيو</a><a href="cart.html" class="${on('cart.html')}"><span>🛒</span>السلة<b class="cc"></b></a><a href="tel:${BRANCHES[0].phone}"><span>📞</span>اتصل</a>`;
 document.body.appendChild(bn);
 Cart.badge();
 window.addEventListener('pageshow',()=>Cart.badge());
})();
