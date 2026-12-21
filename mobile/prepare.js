// Copies the web app into www/, which Capacitor packs into the Android and iPhone apps.
const fs=require('node:fs'),path=require('node:path');
const from=path.join(__dirname,'..','app'),to=path.join(__dirname,'www');
fs.rmSync(to,{recursive:true,force:true});
fs.cpSync(from,to,{recursive:true,filter:f=>!/sw\.js$|manifest\.webmanifest$/.test(f)});
const page=path.join(to,'index.html');
fs.writeFileSync(page,fs.readFileSync(page,'utf8').replace(/<link rel="manifest".*\n/,''));
console.log('Copied app/ to mobile/www/');
