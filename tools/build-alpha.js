// Builds the alpha: the same app as app/, as one page for Claude, with account sync in place of device-only storage.
// Run: node tools/build-alpha.js   (writes _alpha/index.html)
const fs=require('node:fs'),path=require('node:path');
const root=path.join(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8').replaceAll('\r','');
const SITE='https://mesmoraz.github.io/addaplate/app/';
function sub(s,a,b){const n=s.split(a).length-1;if(n!==1)throw new Error(`Expected 1 match, found ${n}: ${a.slice(0,70)}`);return s.replace(a,()=>b)}
function build(){
 let js=read('app/app.js').trim(),html=read('app/index.html');
 const a=js.indexOf('/* ---------- storage:'),b=js.indexOf('/* ---------- training logic');if(a<0||b<a)throw new Error('Storage section not found');
 js=js.slice(0,a)+read('tools/alpha-sync.js')+js.slice(b);
 js=sub(js,"const LS='addaplate.v1'","const LS='overload.v1'"); // the name this phone already uses
 js=js.replace(/const isApp=.*\n/,'const isApp=()=>true;\n');
 js=sub(js,'\nsetupInstall();\nstartNative();\n','\ninitDb();\n');
 js=sub(js,'\n try{\n  const f=new File(',"\n try{const d=window.claude&&await window.claude.use('downloads');if(d){await d.save({filename:name,data});toast('Backup saved');return}}catch(e){}\n try{\n  const f=new File(");
 js=sub(js,'Saved only on this device. Nothing is uploaded. Clearing browser data or deleting the app can erase it, so export a backup now and then.',"${col?'Saved privately to your Claude account, so it follows you across devices. Only you can see it.':'Saved on this device. Open it while signed in to Claude to keep it in your account.'}");
 js=sub(js,'href="privacy.html"',`target="_blank" rel="noopener" href="${SITE}privacy.html"`);js=sub(js,'href="LICENSE.txt"',`target="_blank" rel="noopener" href="${SITE}LICENSE.txt"`);
 html=html.replace(/<meta http-equiv="Content-Security-Policy".*\n/,'').replace(/<meta (name="(theme-color|apple-mobile|twitter)|property=).*\n/g,'').replace(/<link rel="(manifest|icon|apple-touch-icon)".*\n/g,'').replace(/@font-face\{.*\n/g,'');
 html=sub(html,'</title>\n','</title>\n<meta name="claude:search" content="Workout planner and training log. It builds each session from a split, goal and equipment, and raises weights and reps automatically (progressive overload). Has a rest timer, history, progress charts and activity logging. Also known as a gym tracker or lifting app.">\n');
 html=sub(html,'<style>','<link rel="preconnect" href="https://fonts.googleapis.com">\n<link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700;800&family=Barlow:wght@400;500;600;700&display=swap" rel="stylesheet">\n<style>');
 html=sub(html,'<span>AddAPlate</span>','<span>AddAPlate</span><small style="font:700 12px Barlow,sans-serif;letter-spacing:0;padding:3px 7px;border-radius:6px;background:var(--card2)">alpha</small>');
 html=sub(html,'<script src="app.js"></script>','<script>\n'+js+'\n</script>');
 if(/(src|href)="(?!https:|#|\$)/.test(html))throw new Error('A local file link is left in the page');
 return html;
}
module.exports={build};
if(require.main===module){const out=path.join(root,'_alpha');fs.mkdirSync(out,{recursive:true});fs.writeFileSync(path.join(out,'index.html'),build());console.log('Built _alpha/index.html')}
