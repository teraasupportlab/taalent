import sys,os,json,tarfile,struct,unicodedata,re,subprocess,tempfile,pathlib,hashlib
p=pathlib.Path(sys.argv[1] if len(sys.argv)>1 else '.'); f=p/'assets/words/SOURCES.json'; m=json.loads(f.read_text()); status=json.loads((p/'assets/words/AUDIO-STATUS.json').read_text())
missing={x['key'] for x in status['targets'] if not x['key'].startswith('@letter:') and not m.get(x['key'],{}).get('local')}
numbers={12:'twaalf',2:'twee',13:'dertien',14:'veertien',15:'vijftien',16:'zestien',17:'zeventien',19:'negentien',20:'twintig',21:'eenentwintig',25:'vijfentwintig',30:'dertig',40:'veertig',50:'vijftig',60:'zestig',70:'zeventig',80:'tachtig',90:'negentig',99:'negenennegentig',11:'elf'}
def tags(data):
 if not data.startswith(b'fLaC'):return {}
 pos=4
 while pos+4<len(data):
  typ=data[pos]&127;last=data[pos]&128;size=int.from_bytes(data[pos+1:pos+4],'big');a=data[pos+4:pos+4+size];pos+=4+size
  if typ==4:
   try:
    vendor=struct.unpack_from('<I',a,0)[0];idx=4+vendor;n=struct.unpack_from('<I',a,idx)[0];idx+=4;o={}
    for _ in range(n):
     size=struct.unpack_from('<I',a,idx)[0];idx+=4;s=a[idx:idx+size].decode();idx+=size;k,v=s.split('=',1);o[k.upper()]=v
    return o
   except: return {}
  if last:break
 return {}
archives=[('dorenda','20130527044525','nld-balm-dorenda_flac.tar'),('numbers','20130526193110','nld-balm-dorenda-num_flac.tar'),('proverbs','20130527075202','nld-balm-dorenda-proverbs_flac.tar'),('wcp','20130527070601','nld-wcp_flac.tar')]
added=[]
for name,ts,fn in archives:
 path=pathlib.Path('shtooka-'+name+'.tar')
 if not path.exists():continue
 url=f'https://web.archive.org/web/{ts}id_/http://download.shtooka.net/{fn}'
 try:
  with tarfile.open(path,mode='r|') as t:
   for item in t:
    if not item.name.endswith('.flac'):continue
    data=t.extractfile(item).read()
    if len(data)!=item.size:continue
    md=tags(data);word=md.get('SWAC_TEXT',md.get('TITLE',''));key=unicodedata.normalize('NFC',word.lower().strip(' .!?…'))
    if name=='numbers' and key.isdecimal():key=numbers.get(int(key),key)
    if key not in missing:continue
    lic=md.get('SWAC_COLL_LICENSE',md.get('LICENSE',''));artist=md.get('SWAC_SPEAK_NAME',md.get('ARTIST',''));language=md.get('SWAC_LANG','')
    # Only import recordings whose own embedded metadata authorizes unrestricted redistribution.
    if language!='nld' or not artist:continue
    if lic=='Creative Commons BY 3.0 U.S':license='CC BY 3.0 US';licenseURL='https://creativecommons.org/licenses/by/3.0/us/'
    elif name=='wcp' and lic=='GFDL/CC-by' and key in m:
     from urllib.parse import unquote,urlparse
     prev=m[key]
     expected=unquote(urlparse(prev.get('source','')).path.split('File:')[-1]).rsplit('.',1)[0].replace('_',' ').lower()
     got=pathlib.PurePosixPath(item.name).stem.replace('_',' ').lower()
     if expected!=got or not re.match(r'^CC BY(?:-SA)? [0-9]',prev.get('license','')):continue
     a=prev.get('artist','').lower()
     if not ('gerard' in artist.lower() and 'gerard' in a):continue
     license=prev['license'];licenseURL=prev['licenseURL']
    else:
     print('SKIP LICENSE',key,lic,artist,flush=True);continue
    dest=re.sub(r'[^\w-]','-',key,flags=re.UNICODE).strip('-')+'-swac-'+hashlib.sha256(key.encode()).hexdigest()[:6]+'.mp3'
    with tempfile.NamedTemporaryFile(suffix='.flac') as o:
     o.write(data);o.flush();subprocess.run(['ffmpeg','-v','error','-y','-i',o.name,'-map_metadata','-1','-ac','1','-ar','44100','-c:a','libmp3lame','-q:a','4',str(p/'assets/words'/dest)],check=True)
    old=m.get(key);v={'source':(old.get('source') if name=='wcp' and old else url),'archive':url,'artist':artist,'license':license,'licenseURL':licenseURL,'copyright':md.get('SWAC_COLL_COPYRIGHT',md.get('COPYRIGHT','')),'description':f"Human Dutch recording with embedded transcript: {word}. Shtooka collection {fn}.",'archiveEntry':item.name,'local':'assets/words/'+dest,'status':'embedded transcript, speaker, language and redistribution license verified; converted to MP3; not independently auditioned'}
    if old:v['previousSource']=old
    m[key]=v;missing.remove(key);added.append(key);print('ADDED',key,word,artist,flush=True)
 except (tarfile.ReadError,EOFError) as e:print('PARTIAL',name,str(e),flush=True)
f.write_text(json.dumps(dict(sorted(m.items())),ensure_ascii=False,indent=2));print('TOTAL ADDED',len(added),'MISSING',len(missing),flush=True)
