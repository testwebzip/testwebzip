/* Store-style download page + its settings */
function storePage(C){
const css=`:root{--bg:#fff;--fg:#1f1f1f;--mu:#5f6368;--line:#e3e5e8;--go:#01875f;--on:#fff;color-scheme:light}
@media(prefers-color-scheme:dark){:root{--bg:#121314;--fg:#e8eaed;--mu:#9aa0a6;--line:#303134;--go:#00d18b;--on:#062b1d;color-scheme:dark}}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--fg);font:15px/1.55 Roboto,system-ui,sans-serif}main{max-width:40rem;margin:auto;padding:20px}
header{display:flex;gap:18px;align-items:center}h1{margin:0;font-size:1.55rem;line-height:1.2}h2{font-size:1.1rem;margin:28px 0 8px}.mu{color:var(--mu);font-size:.85rem}.dev{color:var(--go);font-weight:600}
.ic{position:relative;width:84px;height:84px;flex:none}.ic>div,.ic>img{position:absolute;inset:0;width:100%;height:100%;border-radius:22%;object-fit:cover;transition:transform .4s,border-radius .4s}.ic>div{display:grid;place-items:center;background:var(--go);color:var(--on);font-size:2.4rem;font-weight:700}
.ic svg{position:absolute;inset:-6px;width:96px;height:96px;transform:rotate(-90deg);opacity:0}.ic circle{fill:none;stroke-width:5;stroke:var(--line)}#arc{stroke:var(--go);stroke-linecap:round;stroke-dasharray:283;stroke-dashoffset:283;transition:stroke-dashoffset .2s}
.busy .ic>div,.busy .ic>img{transform:scale(.68);border-radius:50%}.busy .ic svg{opacity:1}.done .ic>div,.done .ic>img{animation:pop .5s}@keyframes pop{50%{transform:scale(1.12)}}
.stats{display:flex;overflow-x:auto;margin:20px 0}.stats div{flex:1;text-align:center;padding:0 14px;border-left:1px solid var(--line);white-space:nowrap}.stats div:first-child{border:0}.stats b{display:block}
button,.b{font:600 1rem Roboto,system-ui,sans-serif;border:0;border-radius:24px;padding:12px;width:100%;background:var(--go);color:var(--on);cursor:pointer}button:disabled{opacity:.6}.alt{background:none;color:var(--go);border:1px solid var(--line);margin-top:8px}
#shots{display:flex;gap:8px;overflow-x:auto}#shots img{height:300px;border-radius:12px}
dl{display:grid;grid-template-columns:auto 1fr;gap:6px 18px;margin:0;word-break:break-word}dt{color:var(--mu)}dd{margin:0;text-align:right}
.stars button{width:auto;background:none;color:var(--mu);font-size:2rem;padding:0 4px}.stars button.on{color:var(--go)}input,textarea{width:100%;margin:6px 0;padding:11px;border-radius:10px;border:1px solid var(--line);background:var(--bg);color:var(--fg);font:inherit}
.bar{display:flex;gap:8px;align-items:center;font-size:.75rem}.bar i{flex:1;height:8px;border-radius:8px;background:var(--line);overflow:hidden}.bar i span{display:block;height:100%;background:var(--go)}.rv{border-top:1px solid var(--line);padding:12px 0;white-space:pre-wrap;word-break:break-word}a{color:var(--go)}
main{position:relative}#bg{position:fixed;inset:0;z-index:-1;overflow:hidden;pointer-events:none;background:radial-gradient(60vmax 60vmax at 0 0,#3b82f640,transparent 60%),radial-gradient(60vmax 60vmax at 100% 35%,#a855f73a,transparent 60%),radial-gradient(70vmax 70vmax at 20% 100%,#10b98136,transparent 60%),var(--bg)}
#bg:before{content:"";position:absolute;inset:0;background-image:radial-gradient(var(--mu) 1px,transparent 1.5px);background-size:26px 26px;opacity:.22}
.tile{position:absolute;width:var(--s);height:var(--s);border-radius:28%;display:grid;place-items:center;background:linear-gradient(135deg,var(--a),var(--b));box-shadow:0 12px 30px #0004;opacity:.3;animation:float var(--t) ease-in-out infinite alternate}
.tile svg{width:54%;height:54%;fill:none;stroke:#fff;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
@keyframes float{from{transform:translateY(0) rotate(-12deg)}to{transform:translateY(-46px) rotate(12deg)}}
main{position:relative;background:color-mix(in srgb,var(--bg) 76%,transparent);backdrop-filter:blur(8px);border-radius:20px;min-height:100vh}
main{background:none;backdrop-filter:none;padding:14px}.tile{opacity:.45}
header,.box,.stats div,dl{background:color-mix(in srgb,var(--bg) 82%,transparent);border:1px solid color-mix(in srgb,var(--mu) 25%,transparent);border-radius:20px;box-shadow:0 10px 30px #0002}
header{flex-direction:column;text-align:center;padding:26px 16px 18px;gap:14px;border-top:4px solid var(--go)}
.ic{width:108px;height:108px}.ic svg{width:120px;height:120px}.ic>div{background:linear-gradient(135deg,#00d18b,#3b82f6,#8b5cf6);color:#fff;font-size:3rem}.ic>div,.ic>img{box-shadow:0 14px 34px #3b82f666}
h1{font-size:1.9rem}.chips{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin-top:10px}.chips span{font-size:.75rem;border-radius:20px;padding:4px 11px;background:color-mix(in srgb,var(--go) 16%,transparent);color:var(--go);font-weight:600}
.stats{gap:8px;margin:14px 0}.stats div,.stats div:first-child{border:1px solid color-mix(in srgb,var(--mu) 25%,transparent);padding:12px 8px}
#go{background:linear-gradient(100deg,#00c982,#3b82f6);color:#fff;padding:16px;font-size:1.1rem;box-shadow:0 10px 26px #00c98255}
.box{padding:4px 16px 14px;margin-top:14px}.box h2{margin:12px 0 8px}ol{counter-reset:s;list-style:none;padding:0;margin:0}ol li{counter-increment:s;display:flex;gap:12px;align-items:center;margin:10px 0}ol li:before{content:counter(s);flex:none;width:30px;height:30px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(135deg,#00c982,#3b82f6);color:#fff;font-weight:700}
dl{padding:14px 16px;gap:10px 18px}footer{text-align:center;padding:22px 0 8px}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}`;
const app=function(C){
const $=i=>document.getElementById(i),e=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const mb=n=>n?(n/1048576).toFixed(1)+' MB':'—',key='jcgot:'+C.id;
const newer=(a,b)=>String(a).localeCompare(String(b),undefined,{numeric:true})>0;
let R,state='Install';
const icon=C.logo?'<img src="'+e(C.logo)+'" alt="">':'<div>'+e(C.name[0]||'A')+'</div>';
document.body.innerHTML='<main><header id=hd><div class=ic>'+icon+'<svg viewBox="0 0 100 100"><circle cx=50 cy=50 r=45 /><circle id=arc cx=50 cy=50 r=45 /></svg></div><div><h1>'+e(C.name)+'</h1><div class=dev>'+e(C.dev)+'</div><div class=mu id=st>Loading…</div><div class=chips><span>Android app</span><span>Free</span><span>Direct download</span></div></div></header><div class=stats id=stats></div><button id=go disabled>Install</button><button class=alt id=cx hidden>Cancel download</button><button class=alt id=sh>Share</button><p class=mu id=hint></p><div id=shots>'+C.shots.map(s=>'<img alt="Screenshot" src="'+s+'">').join('')+'</div><div id=new></div>'+(C.about?'<section class=box><h2>About this app</h2><p style="white-space:pre-wrap">'+e(C.about)+'</p></section>':'')+'<section class=box><h2>How to install</h2><ol><li>Tap Install and wait for the download.</li><li>Open the APK from your notifications or Downloads.</li><li>If Android asks, allow installs from your browser, then tap Install.</li></ol></section><div id=rev></div><h2>App info</h2><dl id=info></dl><footer class=mu>Published by '+e(C.dev||C.name)+'</footer></main>';
const bg=document.createElement('div');bg.id='bg';bg.setAttribute('aria-hidden','true');
const P=['M8 5v14l11-7z','M9 18V5l11-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0M20 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0','M4 7h4l2-3h4l2 3h4v13H4zM12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8','M4 5h16v11H9l-5 4z','M7 8h10a5 5 0 0 1 4 8c-2 3-4-1-6-1H9c-2 0-4 4-6 1a5 5 0 0 1 4-8M7 11v3M5.5 12.5h3','M12 3l3 6 6 1-4.5 4.5 1 6.5-5.500-3-5.500 3 1-6.500L3 10l6-1z','M13 2L4 14h7l-1 8 9-12h-7z','M12 8v4l3 2M12 4a9 9 0 1 0 0 18 9 9 0 0 0 0-18M9 1h6'];
const col=[['#3b82f6','#6366f1'],['#ec4899','#f43f5e'],['#f59e0b','#f97316'],['#10b981','#14b8a6'],['#8b5cf6','#d946ef']];
[[2,6,58],[80,3,46],[70,22,66],[3,34,44],[86,45,56],[6,62,70],[74,70,48],[30,86,52],[84,90,40],[42,2,36]].forEach(([x,y,z],n)=>{bg.innerHTML+='<div class=tile style="left:'+x+'%;top:'+y+'%;--s:'+z+'px;--t:'+(5+n%5*2)+'s;--a:'+col[n%5][0]+';--b:'+col[n%5][1]+'"><svg viewBox="0 0 24 24"><path d="'+P[n%8]+'"/></svg></div>'});
document.body.prepend(bg);
let rating='';
function stats(){$('stats').innerHTML=(rating?'<div><b>'+rating+' ★</b><span class=mu>Rating</span></div>':'')+[[R.versionName||'—','Version'],[mb(R.size),'Size'],[R.date||'—','Updated']].map(x=>'<div><b>'+e(x[0])+'</b><span class=mu>'+x[1]+'</span></div>').join('')}
async function check(){
 let got='';try{got=localStorage.getItem(key)||''}catch(x){}
 let inst=null;try{inst=(await navigator.getInstalledRelatedApps()).find(a=>a.id===C.pkg)}catch(x){}
 let hint='After the download, open the file and tap Install. Android may ask you to allow installs from your browser.';
 if(inst&&inst.version){state=newer(R.versionName,inst.version)?'Update':'Installed';hint=state=='Update'?'You have version '+inst.version+'. Version '+R.versionName+' is ready.':'You already have the latest version. Open it from your home screen.'}
 else if(got&&newer(R.versionName,got)){state='Update';hint='You downloaded version '+got+' here before. '+hint}
 $('go').textContent=state=='Installed'?'Installed. Download again':state=='Update'?'Update this app':'Install';
 $('go').disabled=false;$('st').textContent=state=='Update'?'Update available':state=='Installed'?'Installed on this phone':'Free';$('hint').textContent=hint}
function save(url,name){const a=document.createElement('a');a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove()}
$('go').onclick=async()=>{
 const b=$('go'),h=$('hd'),name=C.name.replace(/[^\w-]+/g,'_')+'-'+(R.versionName||'')+'.apk';
 b.disabled=true;h.className='busy';$('arc').style.strokeDashoffset=283;
 try{const ac=new AbortController(),cx=$('cx'),go=b.onclick;cx.hidden=false;cx.onclick=()=>ac.abort();const r=await fetch(R.apk,{signal:ac.signal});if(!r.ok)throw 0;const total=+r.headers.get('content-length')||R.size,rd=r.body.getReader(),parts=[];let n=0;
  for(;;){const{done,value}=await rd.read();if(done)break;parts.push(value);n+=value.length;const p=total?Math.min(1,n/total):0;$('arc').style.strokeDashoffset=283*(1-p);b.textContent='Downloading '+Math.round(p*100)+'%';$('st').textContent=mb(n)+' of '+mb(total)}
  const u=URL.createObjectURL(new Blob(parts,{type:'application/vnd.android.package-archive'}));save(u,name);
  h.className='done';b.textContent='Save the file again';b.onclick=()=>save(u,name);$('st').textContent='Downloaded';$('hint').textContent='Open the file from your notifications or Downloads, then tap '+(state=='Update'?'Update':'Install')+'.';
  try{localStorage.setItem(key,R.versionName)}catch(x){}
 }catch(x){h.className='';if(x&&x.name==='AbortError'){$('cx').hidden=true;b.textContent=state=='Update'?'Update this app':'Install';$('st').textContent='Download cancelled';$('arc').style.strokeDashoffset=283;b.disabled=false;return}b.textContent='Try again';$('st').textContent='Opening direct link';$('hint').innerHTML='If nothing downloads, <a href="'+e(R.apk)+'">tap here</a>.';location.href=R.apk}
 $('cx').hidden=true;b.disabled=false};
$('sh').onclick=()=>{if(navigator.share)navigator.share({title:C.name,url:location.href}).catch(()=>{});else navigator.clipboard.writeText(location.href).then(()=>$('sh').textContent='Link copied')};
function reviews(){
 if(!C.db)return;const url=C.db.replace(/\/$/,'')+'/reviews/'+C.id+'.json';let stars=0;
 $('rev').innerHTML='<h2>Ratings and reviews</h2><div id=sum></div><h2>Rate this app</h2><div class=stars>'+[1,2,3,4,5].map(i=>'<button aria-label="'+i+' stars" data-s='+i+'>★</button>').join('')+'</div><input id=rn maxlength=40 placeholder="Your name"><textarea id=rm maxlength=500 rows=3 placeholder="Your message"></textarea><button id=rs>Post review</button><p class=mu id=rmsg></p><div id=list></div>';
 const btn=document.querySelectorAll('[data-s]');btn.forEach(x=>x.onclick=()=>{stars=+x.dataset.s;btn.forEach(y=>y.classList.toggle('on',y.dataset.s<=stars))});
 const load=()=>fetch(url).then(r=>{if(!r.ok)throw 0;return r.json()}).then(j=>{const a=Object.values(j||{}).filter(x=>x.stars>=1&&x.stars<=5).sort((x,y)=>y.at-x.at);
  if(!a.length){$('sum').textContent='No reviews yet. Be the first.';return}
  rating=(a.reduce((s,x)=>s+x.stars,0)/a.length).toFixed(1);stats();
  $('sum').innerHTML='<b style="font-size:2.5rem">'+rating+'</b> <span class=mu>'+a.length+' review'+(a.length>1?'s':'')+'</span>'+[5,4,3,2,1].map(n=>'<div class=bar>'+n+'<i><span style="width:'+a.filter(x=>Math.round(x.stars)==n).length/a.length*100+'%"></span></i></div>').join('');
  $('list').innerHTML=a.slice(0,30).map(x=>'<div class=rv><b>'+e(x.name||'User')+'</b> <span class=dev>'+'★'.repeat(Math.round(x.stars))+'</span><br>'+e(x.msg)+'</div>').join('')}).catch(()=>$('sum').textContent='Reviews could not load.');
 $('rs').onclick=async()=>{if(!stars){$('rmsg').textContent='Tap a star first.';return}$('rs').disabled=true;
  try{const r=await fetch(url,{method:'POST',body:JSON.stringify({stars,name:$('rn').value.trim(),msg:$('rm').value.trim(),at:{'.sv':'timestamp'}})});if(!r.ok)throw 0;$('rmsg').textContent='Thank you, your review is posted.';load()}catch(x){$('rmsg').textContent='Could not post. Try again.';$('rs').disabled=false}};
 load()}
(async()=>{try{
 R=C.rel||await(await fetch('update.json?'+Date.now(),{cache:'no-store'})).json();
 const h=R.history&&R.history[0];R.date=R.date||(h&&h.date);
 stats();
 if(R.notes&&R.notes.length)$('new').innerHTML='<h2>What’s new</h2><ul>'+R.notes.map(t=>'<li>'+e(t)+'</li>').join('')+'</ul>'+(R.history&&R.history.length>1?'<details><summary class=mu>Older versions</summary>'+R.history.slice(1).map(v=>'<p><b>'+e(v.versionName)+'</b> <span class=mu>'+e(v.date)+'</span><br>'+(v.notes||[]).map(e).join('<br>')+'</p>').join('')+'</details>':'');
 $('info').innerHTML=[['Version',R.versionName],['Updated',R.date],['Download size',mb(R.size)],['Platform','Android'],['File type','APK'],['Offered by',C.dev],['Package',C.pkg],['Contact',C.mail],['Website',C.web],['Requires',C.needs],['SHA-256',R.sha256]].filter(x=>x[1]).map(x=>'<dt>'+x[0]+'</dt><dd>'+e(x[1])+'</dd>').join('');
 await check();reviews()
}catch(x){$('st').textContent='Could not load the app info. Refresh the page.'}})();
};
const json=JSON.stringify(C).replace(/</g,'\\u003c');
return '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'+(C.base?'<base href="'+C.base+'">':'')+'<title>'+C.name.replace(/[<&]/g,'')+'</title><link rel="manifest" href="'+C.manifest+'"><style>'+css+'</style></head><body><script>('+app+')('+json+')</scr'+'ipt></body></html>'}

const linkSlug=n=>(n||'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,60)||'tca-timer-app';
const storeManifest=C=>JSON.stringify({name:C.name,related_applications:C.pkg?[{platform:'play',id:C.pkg}]:[],prefer_related_applications:false});

/* settings boxes, shown in the File link section */
const STORE=(()=>{let v={name:'TCA Timer App',dev:'',about:'',mail:'',pkg:'',db:'',logo:'',shots:[]};try{Object.assign(v,JSON.parse(localStorage.getItem('jcStore')))}catch(e){}return v})();
const storeSave=()=>{try{localStorage.setItem('jcStore',JSON.stringify(STORE))}catch(e){alert('The pictures are too big to remember. They still work until you close this page.')}};
const shrink=(f,max)=>new Promise((ok,no)=>{const im=new Image(),u=URL.createObjectURL(f);im.onload=()=>{const k=Math.min(1,max/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=im.width*k;c.height=im.height*k;c.getContext('2d').drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);ok(c.toDataURL('image/webp',.82))};im.onerror=no;im.src=u});
function storeBoxes(before){
 const d=document.createElement('div');
 d.innerHTML='<h3>Store page</h3>'+[['name','App name (also becomes the link name)'],['dev','Owner / developer name'],['mail','Contact email or website'],['pkg','Package name (filled from the APK)'],['db','Reviews database address (Firebase, optional)']].map(([k,l])=>'<label>'+l+'</label><input data-st='+k+'>').join('')+'<label>About this app</label><textarea data-st=about rows=4></textarea><label>App logo</label><input type=file accept="image/*" data-pic=logo><label>Screenshots (up to 4)</label><input type=file accept="image/*" multiple data-pic=shots>';
 before.parentNode.insertBefore(d,before);
 d.querySelectorAll('[data-st]').forEach(i=>{i.value=STORE[i.dataset.st];i.oninput=()=>{STORE[i.dataset.st]=i.value.trim();document.querySelectorAll('[data-st='+i.dataset.st+']').forEach(o=>{if(o!==i)o.value=i.value});storeSave()}});
 d.querySelectorAll('[data-pic]').forEach(i=>i.onchange=async()=>{const k=i.dataset.pic;if(!i.files[0])return;STORE[k]=k=='logo'?await shrink(i.files[0],256):await Promise.all([...i.files].slice(0,4).map(f=>shrink(f,720)));storeSave()})}
function storeConfig(extra){return Object.assign({},STORE,{name:STORE.name||'TCA Timer App',id:linkSlug(STORE.name),manifest:'store.webmanifest'},extra)}
storeBoxes(document.getElementById('fGo'));

/* read name, logo, version and package out of an APK */
function binStrings(d,o){const u8=x=>d.getUint8(x),n=d.getUint32(o+8,true),utf=d.getUint32(o+16,true)&256,base=o+d.getUint32(o+20,true),hs=d.getUint16(o+2,true),out=[];
 for(let i=0;i<n;i++){let p=base+d.getUint32(o+hs+i*4,true),l;
  if(utf){if(u8(p++)&128)p++;l=u8(p++);if(l&128)l=(l&127)<<8|u8(p++)}else{l=d.getUint16(p,true);p+=2;if(l&32768){l=(l&32767)<<16|d.getUint16(p,true);p+=2}l*=2}
  out.push(new TextDecoder(utf?'utf-8':'utf-16le').decode(new Uint8Array(d.buffer,d.byteOffset+p,l)))}
 return out}
function binXml(buf){const d=new DataView(buf),els=[];let S=[];
 for(let o=d.getUint16(2,true);o+8<=d.byteLength;){const t=d.getUint16(o,true),size=d.getUint32(o+4,true);if(size<8)break;
  if(t===1)S=binStrings(d,o);
  if(t===0x102){const a={},start=o+16+d.getUint16(o+24,true),step=d.getUint16(o+26,true);
   for(let i=0;i<d.getUint16(o+28,true);i++){const p=start+i*step,raw=d.getInt32(p+8,true),type=d.getUint8(p+15),val=d.getUint32(p+16,true);
    a[S[d.getUint32(p+4,true)]]={type,val,str:raw>=0?S[raw]:type===3?S[val]:null}}
   els.push({tag:S[d.getUint32(o+20,true)],a})}
  o+=size}
 return els}
/* every value a resource id has, one per screen size or language */
function arscValues(buf,id){const d=new DataView(buf),u16=x=>d.getUint16(x,true),u32=x=>d.getUint32(x,true),out=[];let S=[];
 for(let o=u16(2);o+8<=d.byteLength;){const t=u16(o),size=u32(o+4);if(size<8)break;
  if(t===1)S=binStrings(d,o);
  if(t===0x200&&u32(o+8)===id>>>24)for(let c=o+u16(o+2);c+8<=o+size;c+=u32(c+4)){if(u32(c+4)<8)break;
   if(u16(c)!==0x201||d.getUint8(c+8)!==(id>>>16&255))continue;
   const flags=d.getUint8(c+9),count=u32(c+12),table=c+u16(c+2),want=id&65535;let off=-1;
   if(flags&1){for(let i=0;i<count;i++)if(u16(table+i*4)===want)off=u16(table+i*4+2)*4}
   else if(want<count){if(flags&2){const v=u16(table+want*2);if(v!==65535)off=v*4}else{const v=u32(table+want*4);if(v!==0xFFFFFFFF)off=v}}
   if(off<0)continue;
   const e=c+u32(c+16)+off,f=u16(e+2);let type,val;
   if(f&8){type=f>>8;val=u32(e+4)}else if(f&1)continue;else{const v=e+u16(e);type=d.getUint8(v+3);val=u32(v+4)}
   out.push({type,val,str:type===3?S[val]:null,lang:u16(c+28),density:u16(c+34)})}
  o+=size}
 return out}
async function apkInfo(file){
 const z=await JSZip.loadAsync(file),get=n=>z.file(n).async('arraybuffer');
 const els=binXml(await get('AndroidManifest.xml')),man=els.find(x=>x.tag==='manifest').a,app=els.find(x=>x.tag==='application').a;
 const out={pkg:man.package&&man.package.str,vn:man.versionName&&man.versionName.str,name:'',logo:''};
 const arsc=z.file('resources.arsc')?await get('resources.arsc'):null;
 const values=(v,depth=0)=>!v?[]:v.type===1&&arsc&&depth<6?arscValues(arsc,v.val).flatMap(x=>x.type===1?values(x,depth+1):[x]):[v];
 const labels=values(app.label);out.name=((labels.find(x=>!x.lang)||labels[0]||{}).str||app.label&&app.label.str||'');
 const raster=list=>list.filter(x=>/\.(png|webp|jpe?g)$/i.test(x.str||'')).sort((a,b)=>(b.density||0)-(a.density||0))[0];
 const image=async path=>createImageBitmap(new Blob([await get(path)]));
 try{const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d'),icons=values(app.icon),best=raster(icons);
  if(best){g.drawImage(await image(best.str),0,0,256,256);out.logo=c.toDataURL('image/webp',.9)}
  else{const xml=icons.find(x=>/\.xml$/i.test(x.str||''));let drawn=0;
   if(xml){const layers=binXml(await get(xml.str));for(const tag of ['background','foreground']){const l=layers.find(x=>x.tag===tag);if(!l)continue;
     const vs=values(l.a.drawable),img=raster(vs),color=vs.find(x=>x.type>=28&&x.type<=31);
     if(img){g.drawImage(await image(img.str),-64,-64,384,384);if(tag==='foreground')drawn=1}
     else if(color){g.fillStyle='#'+(color.val&0xFFFFFF).toString(16).padStart(6,'0');g.fillRect(0,0,256,256)}}}
   if(drawn)out.logo=c.toDataURL('image/webp',.9)}}catch(e){}
 return out}
/* put what was found into the Store page boxes */
async function storeDetect(file,keepName){
 const i=await apkInfo(file);
 if(i.name&&!(keepName&&STORE.name))STORE.name=i.name;
 if(i.logo||STORE.pkg!==(i.pkg||''))STORE.logo=i.logo;STORE.pkg=i.pkg||'';
 document.querySelectorAll('[data-st]').forEach(x=>x.value=STORE[x.dataset.st]);storeSave();return i}
document.getElementById('fFile').addEventListener('change',async e=>{
 const f=e.target.files[0],m=document.getElementById('fMsg');if(!f||!/\.apk$/i.test(f.name))return;
 m.textContent='Reading your app…';const go=document.getElementById('fGo');go.disabled=true;
 try{const i=await storeDetect(f);m.textContent='Found: '+(i.name||'no name')+', version '+(i.vn||'?')+(i.logo?', logo found.':'. The logo could not be read, so choose it under App logo.')}
 catch(x){m.textContent='Could not read this APK. Fill in the boxes yourself.'}go.disabled=false});
