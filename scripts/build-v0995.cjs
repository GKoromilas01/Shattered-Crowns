/* Build only from the exact standalone the owner played, not the older main. */
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),vm=require('node:vm');
const ROOT=path.resolve(__dirname,'..'),EXPECTED='21243bb1b3ce8b3278b86e978dde79c03945dfc6';
function build(input,output){
 const bytes=fs.readFileSync(input),blob=crypto.createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex');
 if(blob!==EXPECTED)throw Error('Refusing an unverified baseline: expected owner 0.99.4 blob '+EXPECTED+', got '+blob);
 const source=bytes.toString('utf8'),js=fs.readFileSync(path.join(ROOT,'src/v0995/atlas.js'),'utf8'),css=fs.readFileSync(path.join(ROOT,'src/v0995/atlas.css'),'utf8');new vm.Script(js);
 const map=fs.readFileSync(path.join(ROOT,'assets/v0995/world-map-original.jpg'));
 const additions='<style id="sc995AtlasStyle">'+css+'</style><script id="sc995MapData" type="application/json">'+JSON.stringify('data:image/jpeg;base64,'+map.toString('base64'))+'</script><script id="sc995AtlasModule">'+js+'</script>';
 if(!source.includes("window.scGameVersion='0.99.4'"))throw Error('Missing source version');
 let html=source.replace("window.scGameVersion='0.99.4'","window.scGameVersion='0.99.5'");
 const end=html.lastIndexOf('</body>');if(end<0)throw Error('No body closing tag');html=html.slice(0,end)+additions+html.slice(end);
 let scripts=0;for(const m of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)){if(/\btype\s*=\s*["'](?:application\/json|text\/plain|[^"']*shader)/i.test(m[1]))continue;if(/\bsrc\s*=/i.test(m[1]))continue;new vm.Script(m[2],{filename:'inline-'+(++scripts)});}
 fs.mkdirSync(path.dirname(output),{recursive:true});fs.writeFileSync(output,html);
 return {sourceBlob:blob,sourceBytes:bytes.length,outputBytes:Buffer.byteLength(html),inlineScriptsChecked:scripts,mapSHA256:crypto.createHash('sha256').update(map).digest('hex')};
}
module.exports={build,EXPECTED};if(require.main===module){const [input,output]=process.argv.slice(2);if(!input||!output)throw Error('Usage: node scripts/build-v0995.cjs verified-0.99.4.html output.html');console.log(JSON.stringify(build(input,output),null,2));}
