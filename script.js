(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const ld=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(x){return d}};
const st=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(x){}};
const cfg=Object.assign({fmt:'mp4',q:'auto',wm:'no',dest:'download',auto:0,notif:0,save:0,name:1,lang:'id',size:'m',dark:matchMedia('(prefers-color-scheme:dark)').matches?1:0},ld('nl_cfg',{}));
let hist=ld('nl_hist',[]),items=[],cache={},dir=null,chain=Promise.resolve(),tt;
const body=document.body,put=()=>st('nl_cfg',cfg),sleep=ms=>new Promise(r=>setTimeout(r,ms));
const tr=s=>{const p=s.split('|');return cfg.lang=='en'&&p[1]?p[1]:p[0]};
const e=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const fmtN=n=>n>=1e6?(n/1e6).toFixed(1)+'M':n>=1e3?(n/1e3).toFixed(1)+'K':(n||0);
const ab=u=>u?(u[0]=='/'?'https://www.tikwm.com'+u:u):'';
const star=()=>{try{return+localStorage.getItem('nl_star')||0}catch(x){return 0}};
const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),2800)};
const pop=b=>{b.classList.remove('pop');void b.offsetWidth;b.classList.add('pop')};

const SEG={fmt:[['mp4','Video MP4'],['mp3','Audio MP3'],['jpg','Foto JPG']],q:[['hd','HD 1080p'],['sd','SD 720p'],['low','480p'],['auto','Auto']],wm:[['no','Tanpa Watermark|No watermark'],['yes','Dengan Watermark|With watermark']],dest:[['galeri','Galeri|Gallery'],['download','Folder Download|Downloads folder'],['custom','Folder Custom|Custom folder']],lang:[['id','Indonesia'],['en','English']],size:[['s','A-'],['m','A'],['l','A+']]};
const OPT=[['auto','Auto Download'],['notif','Notifikasi|Notifications'],['save','Hemat Kuota|Data saver'],['name','Nama File Otomatis|Auto rename']];
const F=['Video Tanpa Watermark|No-watermark video','Video Dengan Watermark|Video with watermark','Foto & Slide Carousel HD|HD photos & slides','Story TikTok|TikTok Stories','MP3 / Audio','HD / 4K','Tanpa Login|No login','Auto Paste Link|Auto paste link','Download Massal / Batch|Batch download','Playlist & Semua Video Profil|Playlist & full profile','Preview Sebelum Download|Preview first','Potong Video / Trim|Trim video','Ganti Nama File Otomatis|Auto rename files','Super Cepat|Super fast','Download di Background|Background download','Pause & Resume','Hemat Kuota|Data saver','Simpan ke Galeri / Folder Custom|Save to gallery / folder','Riwayat Download|Download history','Tanpa Iklan|No ads','Mode Gelap|Dark mode','Multi Bahasa|Multi language','Bagikan Langsung|Share instantly','Tanpa Batasan|No limits'];
const SH=()=>({
traktir:['Traktir Netls','<p>Netls gratis dan bakal tetap gratis. Kalau lo kebantu dan mau traktir kopi buat yang bikin, makasih banyak.</p><a class="btn" target="_blank" rel="noopener" href="https://trakteer.id">Traktir lewat Trakteer</a>'],
privasi:['Kebijakan Privasi','<p>Netls nggak minta akun dan nggak nyimpen link atau file lo di server kami. Riwayat dan pengaturan cuma disimpan di browser lo sendiri, bisa dihapus kapan aja.</p><p>Link yang lo tempel dikirim ke tikwm.com buat ambil datanya, jadi aturan privasi mereka juga berlaku di situ.</p>'],
syarat:['Syarat & Ketentuan','<p>Pakai buat konten lo sendiri atau yang udah dapat izin dari kreatornya. Hak cipta tetap punya pembuat videonya, dan Netls nggak berafiliasi sama TikTok.</p>'],
kontak:['Hubungi Kami','<p>Nemu bug atau punya saran? Kabarin aja lewat email.</p><a class="btn" href="mailto:websitescarlett@gmail.com">Kirim Email</a>'],
nilai:['Nilai Netls','<p>Suka sama Netls? Kasih bintang dong.</p><div class="stars">'+[1,2,3,4,5].map(n=>`<button data-star="${n}" class="${n<=star()?'on':''}">★</button>`).join('')+'</div>']
});

const theme=()=>{const r=document.documentElement;r.dataset.theme=cfg.dark?'dark':'light';r.style.fontSize={s:'14px',m:'16px',l:'18px'}[cfg.size];r.lang=cfg.lang;if(window.NetlsApp)NetlsApp.theme(!!cfg.dark);$('meta[name=theme-color]').content=cfg.dark?'#262624':'#faf9f5'};
function apply(){
 theme();
 $$('[data-en]').forEach(n=>{if(!n.dataset.id)n.dataset.id=n.innerHTML;n.innerHTML=cfg.lang=='en'?n.dataset.en:n.dataset.id});
 $('#url').placeholder=tr('Tempel link TikTok di sini (boleh banyak, satu baris satu link)|Paste TikTok links here (one per line)');
 renderMenu();renderSeg();renderOpts();renderFeat();renderHist();
}
function renderSeg(){$$('.seg[data-k]').forEach(s=>{const k=s.dataset.k;s.innerHTML=SEG[k].map(([v,l])=>`<button data-v="${v}" class="${cfg[k]==v?'on':''}">${tr(l)}</button>`).join('')})}
function renderOpts(){$('#opts').innerHTML=OPT.map(([k,l])=>`<button class="sw ${cfg[k]?'on':''}" data-t="${k}"><span>${tr(l)}</span><i></i></button>`).join('')}
function renderFeat(){$('#feat').innerHTML=F.map(s=>`<div class="f"><i></i>${tr(s)}</div>`).join('')}
function renderMenu(){
 let i=0;const li=(l,h,x)=>`<a href="${h}" ${x||''} style="--i:${i++}">${tr(l)}</a>`;
 $('#dbody').innerHTML='<h4>MENU</h4>'+[['Fitur|Features','#fitur'],['Cara Pakai|How to Use','#cara'],['Tentang APK|About the App','#tentang'],['Traktir|Treat Us','#','data-sheet=traktir'],['FAQ','#faq'],['Unduh APK|Get the APK','https://liliyanadezenith.github.io/netlsouls/','target="_blank" rel="noopener"']].map(a=>li(...a)).join('')+
 `<h4>${tr('SETTING WEB|WEB SETTINGS')}</h4>
 <div class="row" style="--i:${i++}"><span>${tr('Mode Gelap|Dark Mode')}</span><button class="sw ${cfg.dark?'on':''}" data-t="dark"><i></i></button></div>
 <div class="row" style="--i:${i++}"><span>${tr('Bahasa|Language')}</span><div class="seg" data-k="lang"></div></div>
 <div class="row" style="--i:${i++}"><span>${tr('Ukuran Teks|Text Size')}</span><div class="seg" data-k="size"></div></div>
 <h4>${tr('LAINNYA|MORE')}</h4>`+[['Kebijakan Privasi|Privacy Policy','#','data-sheet=privasi'],['Syarat & Ketentuan|Terms & Conditions','#','data-sheet=syarat'],['Hubungi Kami|Contact Us','#','data-sheet=kontak'],['Nilai|Rate','#','data-sheet=nilai'],['Bagikan|Share','#','data-act=share']].map(a=>li(...a)).join('');
}
function renderHist(){
 $('#hist').innerHTML=hist.length?hist.map((x,i)=>`<div class="hi"><img src="${e(x.cover)}" alt=""><div><b>${e(x.title)||'TikTok'}</b><small>@${e(x.author)} · ${e(x.fmt).toUpperCase()} · ${new Date(x.ts).toLocaleDateString()}</small></div><button class="ghost" data-re="${i}">↻</button></div>`).join('')+`<button class="ghost" id="clr">${tr('Hapus semua|Clear all')}</button>`:`<p class="mute">${tr('Belum ada download. Mulai dari yang pertama.|Nothing yet. Grab your first one.')}</p>`;
}
function sheet(k){const [t,h]=SH()[k];$('#sht').textContent=t;$('#shb').innerHTML=h;body.classList.add('sheeton')}
async function share(d){try{if(window.NetlsApp)NetlsApp.share((d.text?d.text+' ':'')+(d.url||''));else if(navigator.share)await navigator.share(d);else{await navigator.clipboard.writeText(d.url);toast(tr('Link disalin|Link copied'))}}catch(x){}}



async function api(p,q){
 const u='https://www.tikwm.com/api/'+p+'?'+new URLSearchParams(q);let r;
 try{r=await fetch(u)}catch(x){r=await fetch('https://corsproxy.io/?url='+encodeURIComponent(u))}
 const j=await r.json();if(j.code!==0)throw new Error(j.msg||tr('Gagal ambil data|Could not fetch data'));return j.data;
}
const norm=d=>({id:d.id||d.video_id,title:d.title||'',author:(d.author&&d.author.unique_id)||'tiktok',cover:ab(d.cover||d.origin_cover),play:ab(d.play),hd:ab(d.hdplay||d.play),wm:ab(d.wmplay||d.play),music:ab(d.music||(d.music_info&&d.music_info.play)),images:(d.images||[]).map(ab),dur:d.duration||0,views:d.play_count||0,likes:d.digg_count||0});
async function one(l){if(cache[l])return cache[l];const it=norm(await api('',{url:l,hd:1}));it.url=l;return cache[l]=it}
async function profile(l){
 const u=l.match(/@[\w.]+/)[0];let cur=0,out=[];
 for(let i=0;i<10;i++){const d=await api('user/posts',{unique_id:u,count:34,cursor:cur});out.push(...(d.videos||[]).map(v=>{const it=norm(v);it.url='https://www.tiktok.com/'+u+'/video/'+it.id;return it}));if(!d.hasMore)break;cur=d.cursor;await sleep(1100)}
 return out;
}
function check(){const v=$('#url').value.trim(),w=$('#inw');w.classList.remove('ok','bad');if(!v)return;if(/https?:\/\/[^\s]*tiktok\.com/.test(v))w.classList.add('ok');else{void w.offsetWidth;w.classList.add('bad')}}
async function pasteClip(quiet){
 try{
  const t=(window.NetlsApp?NetlsApp.clip():await navigator.clipboard.readText()).trim(),u=$('#url');
  if(!/tiktok\.com/.test(t)){if(!quiet)toast(tr('Clipboard kosong atau bukan link TikTok|Clipboard is empty or not a TikTok link'));return}
  if(u.value.includes(t))return;
  u.value=(u.value.trim()?u.value.trim()+'\n':'')+t;check();if(cfg.auto)go();
 }catch(x){if(!quiet)toast(tr('Izinin akses clipboard dulu ya|Please allow clipboard access'))}
}
async function go(){
 const links=($('#url').value.match(/https?:\/\/[^\s]+/g)||[]).filter(l=>/tiktok\.com/.test(l)),w=$('#inw'),b=$('#go');
 w.classList.remove('ok','bad');void w.offsetWidth;
 if(!links.length){w.classList.add('bad');toast(tr('Link TikTok-nya belum valid|That TikTok link isn’t valid'));return}
 w.classList.add('ok');b.classList.add('ld');b.disabled=true;items=[];$('#res').innerHTML='';
 for(let n=0;n<links.length;n++){
  const l=links[n];
  try{if(n)await sleep(1100);items.push(...(/tiktok\.com\/@[\w.]+\/?(\?.*)?$/.test(l)?await profile(l):[await one(l)]))}catch(er){toast(er.message||'Error')}
 }
 b.classList.remove('ld');b.disabled=false;renderRes();
 if(!items.length)return;
 $('#res').scrollIntoView({behavior:'smooth',block:'start'});
 if(cfg.auto)items.forEach((_,i)=>start(i));
}
function renderRes(){
 $('#res').innerHTML=items.map((it,i)=>{
  const media=it.images.length?`<div class="imgs">${it.images.slice(0,6).map(s=>`<img src="${e(s)}" alt="" loading="lazy">`).join('')}</div>`:`<video src="${e(it.play)}" poster="${e(it.cover)}" controls playsinline preload="${cfg.save?'none':'metadata'}"></video>`;
  const trimUi=(it.images.length||cfg.fmt!='mp4'||!it.dur)?'':`<div class="trim">Trim <input type="number" min="0" max="${it.dur}" value="0" data-s="${i}">–<input type="number" min="0" max="${it.dur}" value="${it.dur}" data-e="${i}">${tr('detik|sec')}</div>`;
  return `<article class="card pv">${media}<div class="meta"><b>${e(it.title)||'TikTok'}</b><small>@${e(it.author)} · ${fmtN(it.views)} views · ${fmtN(it.likes)} likes</small>${trimUi}<div class="acts"><button class="btn" data-dl="${i}">Download</button><button class="ghost" data-sh="${i}">${tr('Bagikan|Share')}</button></div></div></article>`}).join('')+(items.length>1?`<button class="btn main" id="all">${tr('Download semua|Download all')} (${items.length})</button>`:'');
}

function addJob(it){
 const el=document.createElement('div');el.className='job';
 el.innerHTML=`<img src="${e(it.cover)}" alt=""><div class="jm"><b>${e(it.title)||'TikTok'}</b><div class="bar"><i></i></div><small>${tr('Antre...|Queued...')}</small></div><button class="ghost" data-p>⏸</button><button class="ghost" data-c>✕</button>`;
 $('#queue').prepend(el);
 const j={paused:0,cancel:0,bar:el.querySelector('.bar i'),txt:el.querySelector('small')};
 j.set=p=>{p=Math.max(0,Math.min(1,p));j.bar.style.width=p*100+'%';j.txt.textContent=Math.round(p*100)+'%'};
 j.done=()=>{j.set(1);el.classList.add('ok');j.txt.textContent=tr('Berhasil ✓|Done ✓')};
 j.fail=m=>{el.classList.add('bad');j.txt.textContent=m};
 el.querySelector('[data-p]').onclick=ev=>{j.paused=!j.paused;ev.target.textContent=j.paused?'▶':'⏸'};
 el.querySelector('[data-c]').onclick=()=>{j.cancel=1;j.paused=0};
 return j;
}
const start=i=>{const it=items[i],job=addJob(it);chain=chain.then(()=>run(it,job,i)).then(()=>job.done(),er=>job.fail(er==='x'?tr('Dibatalkan|Cancelled'):tr('Gagal, coba lagi|Failed, try again')))};
const pick=it=>cfg.wm=='yes'?it.wm:(cfg.q=='hd'||(cfg.q=='auto'&&!cfg.save))?it.hd:it.play;
const fname=it=>((cfg.name?'Netls_'+it.author+'_'+(it.title||'').slice(0,28):String(it.id)).replace(/[^\w\-]+/g,'_').replace(/_+/g,'_').replace(/^_|_$/g,'')||'netls');
async function grab(u,job,at){
 const r=await fetch(u);if(!r.ok)throw 1;
 const tot=+r.headers.get('content-length')||0,rd=r.body.getReader(),ch=[];let got=0;
 for(;;){
  while(job.paused&&!job.cancel)await sleep(200);
  if(job.cancel)throw 'x';
  const x=await rd.read();if(x.done)break;
  ch.push(x.value);got+=x.value.length;at(tot?got/tot:1-1/(1+got/2e6));
 }
 return new Blob(ch,{type:r.headers.get('content-type')||''});
}
const trim=(blob,s,t)=>new Promise((ok,no)=>{
 const v=document.createElement('video');v.src=URL.createObjectURL(blob);v.playsInline=true;
 v.onloadedmetadata=()=>{v.currentTime=s||.001};
 v.onseeked=()=>{v.onseeked=null;try{const rc=new MediaRecorder(v.captureStream()),ch=[];rc.ondataavailable=x=>ch.push(x.data);rc.onstop=()=>ok(new Blob(ch,{type:'video/webm'}));rc.start();v.play().catch(no);const iv=setInterval(()=>{if(v.currentTime>=t||v.ended){clearInterval(iv);rc.stop();v.pause()}},100)}catch(er){no(er)}};
 v.onerror=no;
});
async function save(blob,name,x){
 if(window.NetlsApp){
  const fn=name+'.'+x,mime={mp4:'video/mp4',mp3:'audio/mpeg',jpg:'image/jpeg',webm:'video/webm'}[x];
  if(!NetlsApp.begin(fn,mime,cfg.dest))throw 1;
  const buf=new Uint8Array(await blob.arrayBuffer());
  for(let i=0;i<buf.length;i+=786432){let s='';const p=buf.subarray(i,i+786432);for(let j=0;j<p.length;j+=8192)s+=String.fromCharCode.apply(null,p.subarray(j,j+8192));if(!NetlsApp.chunk(btoa(s)))throw 1}
  NetlsApp.end();return;
 }
 const f=new File([blob],name+'.'+x,{type:{mp4:'video/mp4',mp3:'audio/mpeg',jpg:'image/jpeg',webm:'video/webm'}[x]});
 if(cfg.dest=='custom'&&window.showDirectoryPicker){try{dir=dir||await showDirectoryPicker({mode:'readwrite'});const w=await(await dir.getFileHandle(f.name,{create:true})).createWritable();await w.write(f);await w.close();return}catch(er){if(er.name=='AbortError')throw 'x';dir=null}}
 if(cfg.dest=='galeri'&&navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f]});return}catch(er){if(er.name=='AbortError')return}}
 const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),12e3);
}
async function run(it,job,i){
 let parts;
 if(cfg.fmt=='mp3'){if(!it.music)throw 1;parts=[[it.music,'mp3']]}
 else if(it.images.length||cfg.fmt=='jpg')parts=(it.images.length?it.images:[it.cover]).map(u=>[u,'jpg']);
 else parts=[[pick(it),'mp4']];
 const base=fname(it),n=parts.length;
 for(let k=0;k<n;k++){
  let [u,x]=parts[k],blob=null;
  const at=p=>job.set((k+p)/n);
  try{blob=await grab(u,job,at)}catch(er){if(er==='x')throw er}
  if(!blob){window.open(u,'_blank');at(1);continue}
  if(x=='mp4'){
   const a=+(($('[data-s="'+i+'"]')||{}).value)||0,b=+(($('[data-e="'+i+'"]')||{}).value)||0;
   if(b&&(a>0||b<it.dur)){try{blob=await trim(blob,a,b);x='webm'}catch(er){toast(tr('Trim belum jalan di browser ini, file disimpan utuh|Trim isn’t supported here, saved the full clip'))}}
  }
  await save(blob,base+(n>1?'_'+(k+1):''),x);
 }
 hist.unshift({title:it.title,author:it.author,cover:it.cover,fmt:cfg.fmt,url:it.url,ts:Date.now()});hist=hist.slice(0,50);st('nl_hist',hist);renderHist();
 if(cfg.notif&&window.NetlsApp)NetlsApp.toast(tr('Download selesai|Download finished'));else if(cfg.notif&&window.Notification&&Notification.permission=='granted')new Notification('Netls',{body:tr('Download selesai|Download finished')});
}

document.addEventListener('click',ev=>{
 const t=ev.target,c=s=>t.closest(s);let b;
 if(b=c('.seg button')){
  const k=b.parentNode.dataset.k;cfg[k]=b.dataset.v;put();
  if(k=='lang'||k=='size')apply();else{$$('.seg[data-k="'+k+'"] button').forEach(x=>x.classList.toggle('on',x==b));pop(b)}
  if(k=='dest'&&cfg.dest=='custom'&&!window.showDirectoryPicker)toast(tr('Browser ini belum bisa pilih folder, file masuk ke Download|This browser can’t pick folders, files go to Downloads'));
  return;
 }
 if(b=c('.sw')){
  const k=b.dataset.t;cfg[k]=cfg[k]?0:1;put();b.classList.toggle('on',!!cfg[k]);pop(b);
  if(k=='dark')theme();
  if(k=='notif'&&cfg.notif&&window.Notification)Notification.requestPermission();
  return;
 }
 if(b=c('[data-dl]'))return start(+b.dataset.dl);
 if(b=c('[data-sh]')){const it=items[+b.dataset.sh];return share({title:'Netls',text:it.title,url:it.url})}
 if(b=c('[data-re]')){$('#url').value=hist[+b.dataset.re].url;check();return scrollTo({top:0,behavior:'smooth'})}
 if(b=c('[data-star]')){const n=+b.dataset.star;$$('[data-star]').forEach(x=>x.classList.toggle('on',+x.dataset.star<=n));try{localStorage.setItem('nl_star',n)}catch(x){}return toast(tr('Makasih bintangnya!|Thanks for the stars!'))}
 if(c('#all'))return items.forEach((_,i)=>start(i));
 if(c('#clr')){hist=[];st('nl_hist',hist);return renderHist()}
 if(c('#paste'))return pasteClip();
 if(c('#go'))return go();
 if(c('#burger'))return body.classList.add('open');
 if(c('#x')||t.id=='ov')return body.classList.remove('open');
 if(c('#shx')||t.id=='sheet')return body.classList.remove('sheeton');
 if(b=c('[data-sheet]')){ev.preventDefault();body.classList.remove('open');return sheet(b.dataset.sheet)}
 if(b=c('[data-act]')){
  ev.preventDefault();body.classList.remove('open');
  share({title:'Netls',text:tr('Downloader TikTok tanpa ribet|TikTok downloader, no hassle'),url:location.href});
  return;
 }
 if(c('#dbody a'))body.classList.remove('open');
});
$('#url').addEventListener('input',check);
$('#url').addEventListener('focus',()=>pasteClip(true));
document.addEventListener('visibilitychange',()=>{if(!document.hidden)pasteClip(true)});
addEventListener('keydown',ev=>{if(ev.key=='Escape')body.classList.remove('open','sheeton')});

const count=el=>{const n=+el.dataset.n,t0=performance.now();(function f(t){const p=Math.min(1,(t-t0)/1600),v=Math.round(n*(1-Math.pow(1-p,3)));el.textContent=n>=1000?(v>=1000?Math.round(v/1000)+'K+':v):v;if(p<1)requestAnimationFrame(f)})(t0)};
const io=new IntersectionObserver(l=>l.forEach(x=>{if(!x.isIntersecting)return;x.target.classList.add('in');x.target.querySelectorAll('[data-n]').forEach(count);io.unobserve(x.target)}),{threshold:.15});
$$('.fu,.stats').forEach(x=>io.observe(x));
apply();
})();
