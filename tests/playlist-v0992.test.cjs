const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const source=fs.readFileSync('src/v070/audio-controller.js','utf8');
const tracks=source.match(/playlistTracks=(\[.*?\]);let playlistIndex/)[1];
const picker=source.match(/let scTrackBag=\[\];function scPickNext\(cur\).*?(?=\n)/)[0];
const ctx=vm.createContext({Math});vm.runInContext('const playlistTracks='+tracks+';'+picker+';this.tracks=playlistTracks;this.next=scPickNext;',ctx);
assert.equal(ctx.tracks.length,21);assert.equal(new Set(ctx.tracks.map(t=>t.file)).size,21);
for(let initial=0;initial<21;initial++){vm.runInContext('scTrackBag=[]',ctx);let current=initial;const heard=new Set([current]);for(let n=0;n<20;n++){current=ctx.next(current);assert(!heard.has(current));heard.add(current);}assert.equal(heard.size,21);assert.notEqual(ctx.next(current),current);}
assert(ctx.tracks.some(t=>t.file==='crown_anthem_i'));assert(ctx.tracks.some(t=>t.file==='crown_anthem_ii'));assert(!ctx.tracks.some(t=>t.file==='greek_byzantine_mystras_vocal_3m'));
console.log('PASS 21 unique tracks; all 21 heard before repeat from every starting track; anthems included; Mystras excluded by owner');
