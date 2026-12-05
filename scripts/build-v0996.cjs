/* Narrow successor to the exact complete owner-preview, not an older rebuild. */
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),vm=require('node:vm');
const ROOT=path.resolve(__dirname,'..'),BASE_SHA256='3f01cc11399f2bdd97cd3b7133be5007cf78e7fb757a2bb564c77e6639d701b0';
function replace(html,id,content){const re=new RegExp('(<script\\b[^>]*id="'+id+'"[^>]*>)([\\s\\S]*?)(</script>)');if(!re.test(html))throw Error('Missing '+id);return html.replace(re,(_,a,b,c)=>a+content+c);}
function build(input,output){
 const bytes=fs.readFileSync(input);if(crypto.createHash('sha256').update(bytes).digest('hex')!==BASE_SHA256)throw Error('Use exact complete owner 0.99.5, not main or an older artifact');
 let html=bytes.toString();for(const[id,file]of [['scAudioController','src/v070/audio-controller.js'],['sc97WorkAudio','src/v0996/work-distance.js'],['sc50OpeningStoryModule','src/v0996/opening-story.js']])html=replace(html,id,fs.readFileSync(path.join(ROOT,file),'utf8'));
 html=html.replace("window.scGameVersion='0.99.5'","window.scGameVersion='0.99.6'");
 let scripts=0;for(const m of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)){if(/\btype\s*=\s*["'](?:application\/json|text\/plain|[^"']*shader)/i.test(m[1])||/\bsrc\s*=/i.test(m[1]))continue;new vm.Script(m[2],{filename:'inline-'+(++scripts)});}
 fs.mkdirSync(path.dirname(output),{recursive:true});fs.writeFileSync(output,html);return{bytes:Buffer.byteLength(html),inlineScriptsChecked:scripts,sha256:crypto.createHash('sha256').update(html).digest('hex')};
}
module.exports={build,replace,BASE_SHA256};if(require.main===module){const[input,output]=process.argv.slice(2);if(!input||!output)throw Error('Usage: build-v0996.cjs verified-0.99.5.html output.html');console.log(JSON.stringify(build(input,output),null,2));}
