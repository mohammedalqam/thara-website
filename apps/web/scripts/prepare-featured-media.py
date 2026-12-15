"""R06 private fixture derivatives; crop/resize original pixels only."""
import hashlib,json,os
from pathlib import Path
from PIL import Image,ImageOps
if os.environ.get('THARA_PREVIEW_ONLY')!='1': raise SystemExit('Private preview opt-in required')
root=Path(__file__).resolve().parents[3]
out=Path(os.environ.get('THARA_MEDIA_OUT',root/'apps/web/public/preview-media'));out.mkdir(parents=True,exist_ok=True)
variants=[
 ('H04','IMG_4602.JPG','featured-wide-1440.webp',(1440,812),(.5,.48)),
 ('H04','IMG_4602.JPG','featured-wide-960.webp',(960,542),(.5,.48)),
 ('H04','IMG_4602.JPG','featured-mobile-780.webp',(780,975),(.5,.5)),
 ('H04','IMG_4602.JPG','featured-mobile-576.webp',(576,720),(.5,.5)),
 ('H05','IMG_4622.webp','featured-living-1000.webp',(1000,750),(.5,.58)),
 ('H05','IMG_4622.webp','featured-living-640.webp',(640,480),(.5,.58)),
 ('H05-detail','IMG_6860.webp','featured-detail-480.webp',(480,640),(.5,.58)),
 ('H05-detail','IMG_6860.webp','featured-detail-320.webp',(320,427),(.5,.58)),
]
records=[]
for slot,name,file,size,center in variants:
 source=root/'assets'/name;im=ImageOps.exif_transpose(Image.open(source)).convert('RGB');w,h=im.size
 cw=w;ch=w*size[1]/size[0]
 if ch>h:ch=h;cw=h*size[0]/size[1]
 left=max(0,min(w-cw,center[0]*w-cw/2));top=max(0,min(h-ch,center[1]*h-ch/2));crop=tuple(round(x)for x in (left,top,left+cw,top+ch))
 target=out/file;im.crop(crop).resize(size,Image.Resampling.LANCZOS).save(target,'WEBP',quality=83,method=6)
 records.append({'slot':slot,'source':'assets/'+name,'sourceSha256':hashlib.sha256(source.read_bytes()).hexdigest(),'sourceSize':[w,h],'crop':crop,'file':file,'width':size[0],'height':size[1],'bytes':target.stat().st_size,'sha256':hashlib.sha256(target.read_bytes()).hexdigest()})
manifest={'phase':'R06','status':'temporary-preview-fixtures','identity':'Other-property photographs permitted by owner for this preview; not verified as featured villa.','permission':'Current owner explicitly permits invented preview facts and images of other villas.','edits':'Original crop and resize only;no retouch/generation/property changes','variants':records}
manifest_path=Path(os.environ.get('THARA_MANIFEST_OUT',out/'featured-media-manifest.json'));manifest_path.write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+'\n')
print([(r['file'],r['bytes'])for r in records])
