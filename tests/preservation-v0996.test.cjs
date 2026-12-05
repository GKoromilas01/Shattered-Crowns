const{test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),os=require('node:os'),path=require('node:path'),vm=require('node:vm'),{build,replace}=require('../scripts/build-v0996.cjs');
const base=process.env.SC996_BASELINE||'index.html';
test('work/story build preserves all other city, map, media and save bytes',{skip:!fs.existsSync(base)&&'Owner 0.99.5 input required'},()=>{
 const original=fs.readFileSync(base,'utf8'),out=path.join(fs.mkdtempSync(path.join(os.tmpdir(),'sc996-preserve-')),'index.html');const info=build(base,out);assert.equal(info.inlineScriptsChecked,188);
 let html=fs.readFileSync(out,'utf8');for(const id of ['scAudioController','sc97WorkAudio','sc50OpeningStoryModule']){const re=new RegExp('<script\\b[^>]*id="'+id+'"[^>]*>([\\s\\S]*?)</script>');html=replace(html,id,original.match(re)[1]);}
 assert.equal(html.replace("window.scGameVersion='0.99.6'","window.scGameVersion='0.99.5'"),original);
});
test('opening cues leave room to read on the unchanged real films',()=>{
 const context={window:{}};vm.runInNewContext(fs.readFileSync('src/v0996/opening-story.js','utf8'),context);
 const clips={realm_dawn:10.125,village:13.042,king_last_hours:10.125,funeral:6.584,empty_throne:10.125,calm:10.417,attack:19.75,march:11.875,hill:19.75,founding_fire:10.125};
 const story=context.window.sc50OpeningStory;assert.equal(story.length,10);
 for(const shot of story){let end=0;assert.ok(clips[shot.video]);for(const cue of shot.cues){assert.ok(cue.start>=end&&cue.end>cue.start&&cue.end<=clips[shot.video]-.5,shot.video+' cue is within actual film');const words=cue.text.trim().split(/\s+/).length;assert.ok(words/(cue.end-cue.start-.7)<=3,shot.video+' readable word rate');assert.ok(cue.text.split('\n').length<=2);end=cue.end;}}
});
