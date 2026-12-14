from PIL import Image,ImageOps,ImageDraw
from pathlib import Path
import json,hashlib,subprocess,shutil,os,sys
root=Path(__file__).resolve().parents[3]; out=Path(os.environ.get('THARA_MEDIA_OUT','/workspace/work/r04/materials')); out.mkdir(parents=True,exist_ok=True)
if os.environ.get('THARA_PREVIEW_ONLY') != '1': sys.exit('Temporary media requires THARA_PREVIEW_ONLY=1')
# Only crops and 2D translation of existing pixels. No generated architecture.
shots=[('IMG_4600.webp',3,.50,.51,1.00,.60,.65,.85),('IMG_4602.webp',2.5,.50,.26,1.00,.50,.25,.95),('IMG_4600.webp',2.5,.70,.72,.64,.63,.72,.72),('IMG_4600.webp',2.5,.50,.51,1.00,.50,.47,1.00),('IMG_4602.webp',2.5,.20,.52,.64,.25,.45,.72),('IMG_4600.webp',2,.50,.51,1.00,.60,.65,.85)]
manifest={'temporary':True,'kind':'2D editorial test loop from original stills; not original filmed footage','finalRights':'pending owner confirmation','fps':24,'duration':15,'variants':{}}
for variant,w,h,crf in [('desktop',1920,1080,24),('mobile',720,1280,25)]:
 folder=out/variant;folder.mkdir(exist_ok=True); entries=[]; frames=[];t=0
 for i,(name,d,cx,cy,z,mx,my,mz) in enumerate(shots):
  im=ImageOps.exif_transpose(Image.open(root/'assets'/name)).convert('RGB');iw,ih=im.size
  centerX,centerY,zoom=(cx,cy,z) if variant=='desktop' else (mx,my,mz)
  cw=min(iw,ih*w/h)*zoom;ch=cw*h/w;left=max(0,min(iw-cw,centerX*iw-cw/2));top=max(0,min(ih-ch,centerY*ih-ch/2));box=(int(left),int(top),int(left+cw),int(top+ch))
  crop=im.crop(box).resize((int(w*1.03)//2*2,int(h*1.03)//2*2),Image.Resampling.LANCZOS); still=folder/f'{i}.png';crop.save(still)
  n=round(d*24);video=folder/f'{i}.mp4'; x='(iw-ow)*(1-n/'+str(n-1)+')' if i==5 else '(iw-ow)*n/'+str(n-1)
  vf=f"crop={w}:{h}:x='{x}':y='(ih-oh)/2',setsar=1"
  subprocess.run(['ffmpeg','-loglevel','error','-y','-loop','1','-framerate','24','-i',str(still),'-vf',vf,'-frames:v',str(n),'-c:v','libx264','-preset','fast','-crf',str(crf),'-profile:v','main','-pix_fmt','yuv420p','-an',str(video)],check=True)
  entries.append({'shot':i+1,'start':t,'end':t+d,'source':'assets/'+name,'sha256':hashlib.sha256((root/'assets'/name).read_bytes()).hexdigest(),'orientedSize':[iw,ih],'crop':box,'motion':'3% planar translation only'}); t+=d
  frames.append(crop.resize((384,216) if variant=='desktop' else (162,288)))
 (folder/'concat.txt').write_text(''.join("file '"+str(folder/f'{i}.mp4')+"'\n" for i in range(6)))
 movie=out/f'opening-{variant}.mp4';subprocess.run(['ffmpeg','-loglevel','error','-y','-f','concat','-safe','0','-i',str(folder/'concat.txt'),'-c','copy','-movflags','+faststart',str(movie)],check=True)
 first=out/f'first-{variant}.png';subprocess.run(['ffmpeg','-loglevel','error','-y','-i',str(movie),'-frames:v','1',str(first)],check=True)
 poster=out/f'opening-{variant}.webp';Image.open(first).save(poster,quality=84,method=6)
 sheet=Image.new('RGB',(1200,660),'#f1e9d9');draw=ImageDraw.Draw(sheet)
 for i,frame in enumerate(frames):
  x=(i%3)*400;y=(i//3)*330;sheet.paste(frame,(x+(400-frame.width)//2,y));draw.text((x+12,y+295),f'{i+1}: {entries[i]["start"]}-{entries[i]["end"]}s | {entries[i]["source"]}',fill='#1d211d')
 sheet.save(out/f'R04-A-{variant}-contact.png')
 manifest['variants'][variant]={'width':w,'height':h,'videoBytes':movie.stat().st_size,'posterBytes':poster.stat().st_size,'shots':entries,'videoSha256':hashlib.sha256(movie.read_bytes()).hexdigest(),'posterSha256':hashlib.sha256(poster.read_bytes()).hexdigest()}
manifest['motionLab']=[]
for i,name in enumerate(['IMG_4600.webp','IMG_4602.webp','IMG_4596.webp']):
 im=ImageOps.exif_transpose(Image.open(root/'assets'/name)).convert('RGB'); im=ImageOps.fit(im,(1280,800),centering=(.5,.5)); target=out/f'lab-index-{i+1}.webp'; im.save(target,quality=80,method=6)
 manifest['motionLab'].append({'source':'assets/'+name,'file':target.name,'width':1280,'height':800,'bytes':target.stat().st_size,'sha256':hashlib.sha256(target.read_bytes()).hexdigest(),'temporary':True,'identity':'unassigned'})
(out/'manifest.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2))
print(json.dumps({k:{s:v[s] for s in ['width','height','videoBytes','posterBytes']} for k,v in manifest['variants'].items()}))
