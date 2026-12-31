(()=>{
async function readZip(blob){const u=new Uint8Array(await blob.arrayBuffer()),v=new DataView(u.buffer);let e=u.length-22;
while(e>=0&&v.getUint32(e,true)!==0x06054b50)e--;if(e<0)throw Error('Not a ZIP file');
const files={};let p=v.getUint32(e+16,true);
for(let i=v.getUint16(e+10,true);i>0;i--){const m=v.getUint16(p+10,true),size=v.getUint32(p+20,true),n=v.getUint16(p+28,true),off=v.getUint32(p+42,true);
const name=new TextDecoder().decode(u.subarray(p+46,p+46+n));const start=off+30+v.getUint16(off+26,true)+v.getUint16(off+28,true),raw=u.subarray(start,start+size);
files[name]=async()=>new Uint8Array(await new Response(m?new Blob([raw]).stream().pipeThrough(new DecompressionStream('deflate-raw')):raw).arrayBuffer());
p+=46+n+v.getUint16(p+30,true)+v.getUint16(p+32,true)}return files}
async function check(blob){const f=await readZip(blob),path=Object.keys(f).find(k=>/^([^/]+\/)?project\.godot$/.test(k));
if(path===undefined)return{godot:false,errors:['No project.godot at the root or in one folder']};
const text=async k=>new TextDecoder().decode(await f[k]()),root=path.slice(0,-13),pj=await text(path),cfg=f[root+'export_presets.cfg']?await text(root+'export_presets.cfg'):'',errors=[];
const get=(s,k)=>(s.match(new RegExp('^'+k+'="?([^"\\r\\n]*)','m'))||[])[1];
const has=r=>r&&f[root+r.replace('res://','')];
if(!/config\/features=.*"4\./.test(pj))errors.push('Not a Godot 4 project');
if(!get(pj,'config/name'))errors.push('App name missing');
if(!has(get(pj,'run/main_scene')))errors.push('Main scene missing');
if(!has(get(pj,'config/icon')))errors.push('Icon missing');
if(get(pj,'window/handheld/orientation')===undefined)errors.push('Orientation not set');
if(!/^name="Android"/m.test(cfg))errors.push('Export preset "Android" missing');
if(!/^([a-z]\w*\.)+[a-z]\w*$/i.test(get(cfg,'package/unique_name')||''))errors.push('Package name missing or invalid');
if(!(+get(cfg,'version/code')>0))errors.push('Version code missing');
if(!get(cfg,'version/name'))errors.push('Version name missing');
return{godot:true,errors,files:f,root}}
if(typeof module!=='undefined')module.exports=check;
if(typeof document==='undefined')return;
const YML="name: APK\non: [push, workflow_dispatch]\npermissions:\n  contents: write\njobs:\n  apk:\n    runs-on: ubuntu-latest\n    container: barichello/godot-ci:4.3\n    steps:\n      - uses: actions/checkout@v4\n      - name: Android setup\n        run: |\n          set -e\n          mkdir -p build ~/.local/share/godot/export_templates ~/.config/godot\n          cp -r /root/.local/share/godot/export_templates/* ~/.local/share/godot/export_templates/\n          if [ -f /root/debug.keystore ]; then cp /root/debug.keystore \"$HOME/debug.keystore\"; else keytool -genkeypair -keyalg RSA -alias androiddebugkey -keypass android -storepass android -keystore \"$HOME/debug.keystore\" -dname \"CN=Android Debug,O=Android,C=US\" -validity 9999; fi\n          JAVA=$(dirname \"$(dirname \"$(readlink -f \"$(which keytool)\")\")\")\n          printf '[gd_resource type=\"EditorSettings\" format=3]\\n\\n[resource]\\nexport/android/android_sdk_path = \"%s\"\\nexport/android/java_sdk_path = \"%s\"\\nexport/android/debug_keystore = \"%s/debug.keystore\"\\nexport/android/debug_keystore_user = \"androiddebugkey\"\\nexport/android/debug_keystore_pass = \"android\"\\n' \"${ANDROID_HOME:-/usr/lib/android-sdk}\" \"$JAVA\" \"$HOME\" > ~/.config/godot/editor_settings-4.3.tres\n      - name: Build\n        run: |\n          godot --headless --import > build/log.txt 2>&1 || true\n          godot --headless --export-debug Android build/app.apk >> build/log.txt 2>&1 || true\n          cat build/log.txt\n          if grep -qE \"SCRIPT ERROR|Parse Error\" build/log.txt; then exit 1; fi\n          test -s build/app.apk\n      - name: Report error\n        if: failure()\n        run: |\n          MSG=$( { grep -A2 -E \"ERROR|rror:|configuration\" build/log.txt || tail -n 20 build/log.txt || echo \"Setup step failed\"; } | head -c 3000 | sed 's/%/%25/g' | awk '{printf \"%s%%0A\", $0}')\n          echo \"::error title=Godot::$MSG\"\n      - uses: softprops/action-gh-release@v2\n        with: {tag_name: \"godot-${{ github.sha }}\", files: build/app.apk}\n";
const $=i=>document.getElementById(i);let P=null;
const log=t=>{$('gdMsg').textContent+=t+'\n'};
$('gdFile').onchange=async e=>{P=null;$('gdMsg').textContent='';$('gdLink').textContent='';try{const r=await check(e.target.files[0]);if(r.godot)log('Godot project detected');
if(r.errors.length)log('BLOCKED:\n- '+r.errors.join('\n- '));else{P=r;const read=async n=>new TextDecoder().decode(await r.files[r.root+n]());P.pj=await read('project.godot');P.cfg=await read('export_presets.cfg');
const get=(s,k)=>(s.match(new RegExp('^'+k+'="?([^"\\r\\n]*)','m'))||[])[1]||'';
$('gdName').value=get(P.pj,'config/name');$('gdApk').value=get(P.pj,'config/name').replace(/\W+/g,'_');$('gdPkg').value=get(P.cfg,'package/unique_name');const inFile=+get(P.cfg,'version/code')||1,last=+(store()?.getItem('gdCode:'+$('gdPkg').value)||0),next=Math.max(inFile,last+1);$('gdCode').value=next;
$('gdOri').value=get(P.pj,'window/handheld/orientation');
$('gdInfo').textContent='Version code in file: '+inFile+'\nLast built here: '+(last||'none')+'\nThis build will use: '+next;
P.icon=P.root+(get(P.pj,'config/icon').replace('res://','')||'icon.png');P.newIcon=null;$('gdIcon').value='';if(self.URL&&self.Image)$('gdPrev').src=URL.createObjectURL(new Blob([await r.files[P.icon]()],{type:'image/png'}));$('gdVer').value=get(P.cfg,'version/name');log('Checks passed. Ready to build.')}}catch(x){log(x.message)}};
function store(){try{return self.localStorage}catch(e){return null}}
$('gdIcon').onchange=async e=>{if(!P||!e.target.files[0])return;try{const img=await createImageBitmap(e.target.files[0]),c=document.createElement('canvas');c.width=c.height=432;const side=Math.min(img.width,img.height);
c.getContext('2d').drawImage(img,(img.width-side)/2,(img.height-side)/2,side,side,0,0,432,432);const blob=await new Promise(z=>c.toBlob(z,'image/png'));P.newIcon=new Uint8Array(await blob.arrayBuffer());$('gdPrev').src=URL.createObjectURL(blob);log('New logo ready.')}catch(x){log('Could not read that picture: '+x.message)}};
$('gdGo').onclick=async()=>{let repo=$('gdRepo').value.trim().replace(/^https?:\/\/github\.com\//,'').replace(/(\.git|\/)$/,''),tok=$('gdTok').value.trim(),b=$('gdGo');
if(!P)return log('Choose a Godot ZIP that passes the checks first.');
if(!/^([\w.-]+\/)?[\w.-]+$/.test(repo)||!tok)return log('Enter a repo name (example: survival-godot) and your GitHub token.');
const gh=async(p,body,method)=>{const r=await fetch('https://api.github.com/repos/'+repo+p,{method:method||(body?'POST':'GET'),cache:'no-store',headers:{Authorization:'Bearer '+tok,Accept:'application/vnd.github+json'},body:body&&JSON.stringify(body)}),j=await r.json().catch(()=>({}));if(!r.ok){const e=Error(j.message||'HTTP '+r.status);e.status=r.status;throw e}return j};
const b64=u=>{let s='';for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode(...u.subarray(i,i+32768));return btoa(s)},wait=()=>new Promise(z=>setTimeout(z,self.GD_WAIT??10000));
const app=$('gdName').value.trim(),pkg=$('gdPkg').value.trim(),code=String($('gdCode').value).trim(),ver=$('gdVer').value.trim(),apk=$('gdApk').value.trim().replace(/\.apk$/i,'').replace(/[^\w.-]+/g,'_')||'app';
if(!app||/["\\]/.test(app+ver)||!/^([a-z]\w*\.)+[a-z]\w*$/i.test(pkg)||!/^[1-9]\d*$/.test(code)||!ver)return log('Check the app name, package name (like com.jc.game), version code and version name.');
const set=(s,k,v)=>s.replace(new RegExp('^'+k+'=.*$','m'),()=>k+'='+v),enc=t=>{const u=new TextEncoder().encode(t);return async()=>u};
P.files[P.root+'project.godot']=enc(set(set(P.pj,'config/name','"'+app+'"'),'window/handheld/orientation',$('gdOri').value||'4'));
if(P.newIcon){const u=P.newIcon;P.files[P.icon]=async()=>u}
let c=set(P.cfg,'package/unique_name','"'+pkg+'"');c=set(c,'package/name','"'+app+'"');c=set(c,'version/code',code);c=set(c,'version/name','"'+ver+'"');
for(const[k,id]of[['internet','gdNet'],['vibrate','gdVib']]){const line='permissions/'+k,val=String(!!$(id).checked);c=c.includes(line+'=')?set(c,line,val):c.replace('[preset.0.options]',()=>'[preset.0.options]\n'+line+'='+val)}
P.files[P.root+'export_presets.cfg']=enc(c);
b.disabled=true;$('gdLink').textContent='';try{
const api=async(p,body)=>{const r=await fetch('https://api.github.com'+p,{method:body?'POST':'GET',headers:{Authorization:'Bearer '+tok,Accept:'application/vnd.github+json'},body:body&&JSON.stringify(body)}),j=await r.json().catch(()=>({}));if(!r.ok)throw Error(j.message||'HTTP '+r.status);return j};
const me=(await api('/user')).login;if(!repo.includes('/'))repo=me+'/'+repo;let info;
try{info=await gh('')}catch(e){if(e.status!==404)throw e;const[own,name]=repo.split('/');log('Creating private repo '+repo+'…');info=await api(own.toLowerCase()===me.toLowerCase()?'/user/repos':'/orgs/'+own+'/repos',{name,private:true,auto_init:true})}
const br=info.default_branch||'main';let head;
try{head=(await gh('/git/ref/heads/'+br)).object.sha}catch(e){if(e.status!=404&&e.status!=409)throw e;await gh('/contents/README.md',{message:'Start',content:btoa('# Game\n')},'PUT');head=(await gh('/git/ref/heads/'+br)).object.sha}
const base=(await gh('/git/commits/'+head)).tree.sha,tree=[{path:'.github/workflows/apk.yml',mode:'100644',type:'blob',content:YML.split('app.apk').join(apk+'.apk')}];
const names=Object.keys(P.files).filter(n=>n.startsWith(P.root)&&!n.endsWith('/')&&!/^(\.godot|\.github|build)\//.test(n.slice(P.root.length)));
for(const[i,n]of names.entries()){log('Uploading '+(i+1)+'/'+names.length);const x=await gh('/git/blobs',{content:b64(await P.files[n]()),encoding:'base64'});tree.push({path:n.slice(P.root.length),mode:'100644',type:'blob',sha:x.sha})}
const t=await gh('/git/trees',{base_tree:base,tree}),c=await gh('/git/commits',{message:'Godot build',tree:t.sha,parents:[head]});await gh('/git/refs/heads/'+br,{sha:c.sha},'PATCH');
log('Uploaded. GitHub is building the APK…');
for(let k=0;k<180;k++){await wait();const run=(await gh('/actions/runs?head_sha='+c.sha)).workflow_runs.find(r=>r.path.endsWith('/apk.yml'));
if(!run||run.status!=='completed')continue;if(run.conclusion!=='success'){let why='';try{for(const job of(await gh('/actions/runs/'+run.id+'/jobs')).jobs)for(const n of await gh('/check-runs/'+job.id+'/annotations'))if(n.annotation_level==='failure')why+=n.message+'\n'}catch(e){}throw Error('Build failed.\n'+why+'Full log: '+run.html_url)}
const rel=await gh('/releases/tags/godot-'+c.sha),a=rel.assets[0],l=document.createElement('a');l.href=a.browser_download_url;l.textContent='Download APK ('+(a.size/1048576).toFixed(1)+' MB)';l.className='btn';$('gdLink').append(l);store()?.setItem('gdCode:'+pkg,code);$('gdCode').value=+code+1;return log('Success.')}
throw Error('Still building. Check the Actions page on GitHub.')}catch(e){log('Error: '+e.message)}finally{b.disabled=false}};
})();
