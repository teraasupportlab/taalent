import sys,os,json,urllib.request,urllib.parse,urllib.error,html,re,subprocess,time,tempfile,hashlib
from pathlib import Path
p=Path(sys.argv[1] if len(sys.argv)>1 else '.'); f=p/'assets/words/SOURCES.json'; manifest=json.loads(f.read_text()); status=json.loads((p/'assets/words/AUDIO-STATUS.json').read_text())
agent='TAAIent-Educational/1.0 (NT2 educational audio; Wikimedia attribution)'
def req(u):return urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':agent}),timeout=20)
def save():
 tmp=f.with_suffix('.tmp');tmp.write_text(json.dumps(dict(sorted(manifest.items())),ensure_ascii=False,indent=2));tmp.replace(f)
def clean(s):return html.unescape(re.sub('<[^>]*>','',s)).strip()
missing=[x['key'] for x in status['targets'] if x['status']!='local' and x['key'] not in manifest]
print('Search metadata for',len(missing),flush=True)
for i in range(0,len(missing),30):
 words=missing[i:i+30]; q={'action':'query','format':'json','titles':'|'.join('File:Nl-'+w+'.ogg' for w in words),'prop':'imageinfo','iiprop':'url|extmetadata','redirects':'1'}
 try:
  with req('https://commons.wikimedia.org/w/api.php?'+urllib.parse.urlencode(q)) as r:data=json.load(r)
  for page in data['query']['pages'].values():
   if 'imageinfo' not in page:continue
   k=page['title'][8:-4].lower().replace('_',' ')
   if k not in words: continue
   m=page['imageinfo'][0]; ext=m['extmetadata']; info=lambda x:clean(ext.get(x,{}).get('value',''))
   lic=info('LicenseShortName')
   if not re.match(r'^CC BY(?:-SA)? [0-9]|^CC0|^Public domain',lic,re.I):continue
   if not info('Artist'):continue
   manifest[k]={'source':m['descriptionurl'],'artist':info('Artist'),'license':lic,'licenseURL':info('LicenseUrl'),'description':info('ImageDescription'),'url':m['url'].split('?')[0],'status':'source metadata verified; exact spoken text not independently listened to'}
  save(); print('metadata',i+len(words),'known',len(manifest),flush=True)
 except urllib.error.HTTPError as e:
  print('metadata HTTP',e.code,e.headers.get('Retry-After'),flush=True)
  if e.code==429:break
 except Exception as e: print('metadata err',str(e),flush=True)
 time.sleep(1)
print('Download',sum(not x.get('local') for x in manifest.values()),flush=True)
for k,m in list(sorted(manifest.items())):
 if m.get('local') or not m.get('url'):continue
 try:
  with req(m['url']) as r: data=r.read(3_000_000)
  if not (data.startswith(b'OggS') or data.startswith(b'RIFF') or data.startswith(b'ID3') or data[:1]==b'\xff'):raise ValueError('not audio')
  fn=re.sub(r'[^\w-]','-',k,flags=re.UNICODE).strip('-')+'-'+hashlib.sha256(k.encode()).hexdigest()[:6]+'.mp3'
  target=p/'assets/words'/fn
  with tempfile.NamedTemporaryFile() as temp:
   temp.write(data);temp.flush()
   subprocess.run(['ffmpeg','-hide_banner','-loglevel','error','-y','-i',temp.name,'-ac','1','-ar','44100','-c:a','libmp3lame','-q:a','4',str(target)],check=True)
  if not target.stat().st_size:raise ValueError('empty')
  m['local']='assets/words/'+fn; m['status']='source metadata verified; audio retrieved and converted; spoken text not independently auditioned'
  save()
  print('LOCAL',k,'total',sum(bool(x.get('local')) for x in manifest.values())+26,flush=True)
  time.sleep(1.5)
 except urllib.error.HTTPError as e:
  print('HTTP',k,e.code,e.headers.get('Retry-After'),flush=True)
  if e.code in (429,503):break
 except Exception as e:print('ERROR',k,str(e),flush=True)
