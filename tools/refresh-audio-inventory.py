from pathlib import Path
import json,subprocess,collections,shutil,zipfile,sys,concurrent.futures,re
p=Path(sys.argv[1] if len(sys.argv)>1 else 'audio-work')
w=p/'assets/words'
mf=w/'SOURCES.json'; m=json.loads(mf.read_text()); st=json.loads((w/'AUDIO-STATUS.json').read_text())
for k,v in m.items():
 if v.get('local') and not (p/v['local']).is_file():raise RuntimeError('missing '+k)
for t in st['targets']:
 k=t['key']
 if k.startswith('@letter:'): continue
 v=m.get(k)
 for f in ('local','source','artist','license','licenseURL','url'): t.pop(f,None)
 if v:
  for f in ('local','source','artist','license','licenseURL','url'):
   if v.get(f):t[f]=v[f]
  t['status']='local' if v.get('local') else 'source_verified_missing_file'
 else:t['status']='source_not_verified'
counts=collections.Counter(t['status'] for t in st['targets']);st['counts']=dict(counts)
# Record coverage using actual lesson samples.
local={t['key'] for t in st['targets'] if t['status']=='local'}
js='\n'.join((p/n).read_text() for n in ('lessons.js','languages.js','module2.js','module3.js','extra-data.js','modules4-15.js','practice-all.js') if (p/n).exists())
js+="\nconst avail=new Set("+json.dumps(sorted(local))+");const sets=[lessons,M2,M3,...M4to15];console.log(JSON.stringify(sets.map((lessons,i)=>{let l=0,n=0,all=0;for(const les of lessons){let k=0;for(const page of les.pages)for(const item of [...page.samples,...(page.dialogue||[])]){if(!item.say)continue;all++;let key=item.say.trim().toLowerCase().replace(/[.!?]+$/,'');if(item.say.startsWith('@letter:'))key=item.say;if(avail.has(key)){k++;n++}}if(k)l++;}return {module:i+1,lessons:lessons.length,localLessons:l,localSamples:n,totalSamples:all}})));"
st['moduleCoverage']=json.loads(subprocess.check_output(['node','-'],input=js.encode()))
(w/'AUDIO-STATUS.json').write_text(json.dumps(st,ensure_ascii=False,indent=2))
(p/'word-audio.js').write_text('// Source metadata. Only local human recordings have a playable src.\nconst wordAudio = '+json.dumps({k:{'src':v.get('local'),'source':v.get('source'),'remote':not bool(v.get('local'))} for k,v in sorted(m.items())},ensure_ascii=False)+';\n')
(w/'BRONNEN.txt').write_text('Nederlandse uitspraak – menselijke opnames\nLokale opnames meestal geconverteerd naar mono-MP3; Tatoeba-bestanden met ND-licentie zijn ongewijzigd overgenomen. Bronlicenties blijven van toepassing. Niet-lokale verwijzingen uitsluitend documentatie.\n\n'+'\n'.join(f"{k}: {v.get('artist','')} | {v.get('license','')} | {v.get('source','')} | {v.get('licenseURL','')} | {v.get('copyright','')} | archief: {v.get('archive','')} | {'lokale MP3' if v.get('local') else 'bron bekend; niet lokaal'}" for k,v in sorted(m.items()))+'\n')
total=sum(counts.values()); note=f"\n## Actuele audio-update\n{counts['local']} van {total} unieke menselijke fragmenten lokaal; {counts['source_verified_missing_file']} bronvermeldingen zonder lokaal bestand; {counts['source_not_verified']} fragmenten zonder geverifieerde bron. Geen TTS, geen externe streaming. Nieuwe bestanden zijn gedownload en technisch gecontroleerd; uitspraak nog niet onafhankelijk op gehoor gecontroleerd. De oudere aantallen hierboven beschrijven voorgaande tussenversies.\n"
read=p/'README.md'; old=read.read_text(); pattern=r'\n## Actuele audio-update\n[\s\S]*?(?=\n## |\Z)'; read.write_text(re.sub(pattern,lambda _:'\n'+note.strip('\n')+'\n',old,count=1) if re.search(pattern,old) else old+note)
def decode(f): subprocess.run(['ffmpeg','-v','error','-threads','1','-i',str(f),'-f','null','-'],check=True,stdout=subprocess.DEVNULL)
with concurrent.futures.ThreadPoolExecutor(max_workers=4) as executor: list(executor.map(decode, sorted(p.rglob('*.mp3'))))
for f in p.glob('*.js'):subprocess.run(['node','--check',str(f)],check=True)
print('COUNTS',counts, 'verified MP3',len(list(p.rglob('*.mp3'))),'lessons',sum(x['lessons'] for x in st['moduleCoverage']))
