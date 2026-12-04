"""Narrow0.99.1 patch: local-file music output and clear opening chapter captions."""
import argparse,importlib.util
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
spec=importlib.util.spec_from_file_location('b',ROOT/'scripts/build-v094.py');b=importlib.util.module_from_spec(spec);spec.loader.exec_module(b)
def build(source,output,web):
 html=source.read_text();assert "window.scGameVersion='0.99.0'" in html
 audio=b.script_content(html,'scAudioController');src=(ROOT/'src/v070/audio-controller.js').read_text()
 # Preserve every existing effects/voice/mix change; replace only recording output logic.
 marker='let fileEl=null,fileState=null,leoAdded=false;'
 helpers=src[src.index(marker):src.index(' function ensureLeoTracks()',src.index(marker))]
 assert audio.count(marker)==1;audio=audio.replace(marker,helpers.strip(),1)
 start=audio.index(' function startFileTrack(');end=audio.index(' function musicInfo()',start)
 newstart=src.index(' function startFileTrack(');newend=src.index(' function musicInfo()',newstart)
 audio=audio[:start]+src[newstart:newend]+audio[end:]
 assert audio.count('function ambient(){if(')==1;audio=audio.replace('function ambient(){if(','function ambient(){syncFileMusic();if(',1)
 old='gain:music?music.gain.value:0}),configure';new="gain:music?music.gain.value:0,output:nativeFileMusic?'native':'web-audio',playing:!!fileEl&&!fileEl.paused,volume:fileEl?.volume||0,mediaError:fileEl?.error?.code||null}),configure"
 assert old in audio;audio=audio.replace(old,new,1)
 html=b.replace_script(html,'scAudioController',audio)
 html=b.replace_script(html,'sc50OpeningStoryModule',(ROOT/'src/v050/opening-story.js').read_text())
 html=html.replace('0.99.0','0.99.1');output.parent.mkdir(parents=True,exist_ok=True);output.write_text(html);b.write_web(html,web,'0.99.1');print(output.stat().st_size)
if __name__=='__main__':
 p=argparse.ArgumentParser(description=__doc__);p.add_argument('source',type=Path);p.add_argument('output',type=Path);p.add_argument('web',type=Path);a=p.parse_args();build(a.source,a.output,a.web)
