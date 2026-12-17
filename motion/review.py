hits=[.17,.39,.58,.80,1.06,1.22,1.39,1.57,1.77,1.99,2.23,2.50,2.79,3.11,3.45,3.83,4.25,4.71,5.20,5.75]
frames=[int(x*30+.5) for x in hits]
cuts=[0]+frames+[210]

from PIL import Image,ImageDraw,ImageFont
import numpy as np,subprocess as sp
from pathlib import Path
root=Path('out/review')
names=['Splash','Splash settle','Pill row','Word row','Checklist','Combos','Ticker','Icon trio','Draw-on','Blue fill','X profile','Chat','Probability','Number roll','Construction','Tower','Map','Gradient','Spec','Category list','End lockup']
cmd=['ffmpeg','-v','error','-i','out/preview.mp4']
a=np.frombuffer(sp.check_output(cmd+['-vn','-f','f32le','-']),np.float32).reshape(-1,2)[:336000]
print('seam',abs(a[-1]-a[0]).max(),'mono corr',np.corrcoef(a.T)[0,1], 'min rms',np.sqrt((a.reshape(140,-1)**2).mean(1)).min())
p=sp.Popen(cmd+['-pix_fmt','rgb24','-f','rawvideo','-'],stdout=sp.PIPE)
pics=[];err=[]
for n in range(210):
 im=Image.frombytes('RGB',(1280,720),p.stdout.read(2764800))
 pics.append(im.resize((384,216),1))
 key={209:'ending',126:'map',40:'ticker',31:'checklist',0:'splash',36:'combos',155:'spec',63:'phone',100:'construction',135:'gradient',59:'landing'}
 if n==0:im.save("out/frame_0.00.png")
 if n in key:im.save(root/(key[n]+'.png'))
assert p.wait()==0

y,x=np.where(np.asarray(im).min(2)>128)
print(x.min(),y.min(),x.max()+1,y.max()+1)
f=ImageFont.truetype('motion/public/Inter.ttf',19)
allcuts=cuts
scenes=[i for i in range(21) if i not in [1,9,13]]
cuts=[allcuts[i] for i in scenes]+[210]
labels=names; names=[labels[i] for i in scenes]
for motion in [0,1]:
 sheet=Image.new('RGB',(1584,9*255 if motion else 5*255),'#10131B');d=ImageDraw.Draw(sheet)
 for i,(l,r) in enumerate(zip(cuts,cuts[1:])):
  mid=(l+r)//2
  assert pics[l].tobytes()!=pics[mid].tobytes()
  x=8+396*(i%(2 if motion else 4))*(1+motion);y=30+255*(i//(2 if motion else 4))
  d.text((x,y-25),'%.3f   %s'%(l/30,names[i]),'white',f)
  if motion:
   sheet.paste(pics[l],(x,y));d.text((x+396,y-25),'%.3f   Midpoint'%(mid/30),'#A8C3FF',f);sheet.paste(pics[mid],(x+396,y))
  else:sheet.paste(pics[min(r-1,l+int(.85*(r-l)))],(x,y))
 sheet.save('out/'+('motion-check.png' if motion else 'preview-contact-sheet.png'))
 if not motion:sheet.resize((900,870)).save('/tmp/sheet9.jpg')
for name,ns in [('ghost-check',[0,33,63,129,159,209]),('name-reveal',[173,175,178,181,186,209])]:
 proof=Image.new('RGB',(768,216*len(ns)//2))
 for i,n in enumerate(ns):proof.paste(pics[n],(384*(i%2),216*(i//2)))
 proof.save(root/(name+'.png'))
names=labels
with open('out/sync-report.md','w') as o:
 print('# Preview QA\n\nThe splash starts at 0.000 s. Frame numbers start at zero. Splash settle, avatar fill and number roll are internal accents. The other 17 cues change scenes. The table shows Remotion timing. Maximum deviation is half a frame.\n\n|Scene or accent|Target (s)|Frame|Actual (s)|Error (frames)|\n|---|---:|---:|---:|---:|',file=o)
 for name,t,n in zip(names[1:],hits,frames):print(f'|{name}|{t:.2f}|{n}|{n/30:.3f}|{n-t*30:+.2f}|',file=o)
sheet=Image.new('RGB',(804,4*262+10),'#10131B');d=ImageDraw.Draw(sheet)
for i,(q,n,title) in enumerate([('',0,'Splash'),('profile-phone',63,'Profile'),('construction-type',100,'Construction'),('gradient-mark',135,'Gradient')]):
 ref=Image.open('references/scene-'+q+'.jpg').resize((384,216),1) if q else Image.open('references/reference-contact-sheet-4fps.jpg').crop((3,3,387,219))
 b=i*262
 d.text((12,b+8),'Reference','white',f);d.text((408,b+8),title+'   %.3fs'%(n/30),'white',f)
 sheet.paste(ref,(12,b+38));sheet.paste(pics[n],(408,b+38))
sheet.save(root/'comparison.png')
w=np.frombuffer(sp.check_output(['ffmpeg','-v','error','-i','assets/audio/polymarket-beat.wav','-f','f32le','-']),np.float32).reshape(-1,2)
print('wav corr',np.corrcoef(w.flatten(),a.flatten())[0,1])
s=np.cumsum(np.mean(a.astype(float)**2,axis=1));l=4800;print('peak position',np.argmax(s[l:]-s[:-l])/48000)
with open('out/sync-report.md','a') as o:
 print('\n## Tempo and levels\n\nThe beat clock interpolates linearly between these BPM values. Cut accents follow the supplied cue list.\n\n|Seconds|BPM|\n|---|---|\n|0–1|150 → 140|\n|1–2.50|140 → 125|\n|2.50–3.83|125 → 110|\n|3.83–5.20|110 → 95|\n|5.20–5.75|95 → 85|\n|5.75–7|Final impact and decay, no further pulse|\n\nStereo RMS in linear full-scale units\n\n|Window (s)|WAV|Decoded preview|\n|---|---:|---:|',file=o)
 for l,h in [(0,1),(1,2.5),(2.5,3.83),(3.83,4.25),(4.25,4.45),(4.71,5.2),(4.7843,4.8843),(5.2,5.75),(5.75,5.85),(6,6.1),(6.9,7)]:
  print('|%.2f–%.2f|'% (l,h)+''.join('%.3f|'%np.sqrt(np.mean(q[round(l*48000):round(h*48000)]**2)) for q in (w,a)),file=o)
from PIL import Image,ImageDraw,ImageFont
from pathlib import Path
root=Path('out/review')
dest=Image.new('RGB',(1648,1088),'#0a101d')
d=ImageDraw.Draw(dest)
def font(size,w):
 f=ImageFont.truetype('motion/public/Inter.ttf',size);f.set_variation_by_axes([14,w]);return f
d.text((25,19),'Polymarket   /   Opening revision',font=font(35,680),fill='white')
d.text((1622,27),'REMOTION   +   THREE.JS      /      30 FPS',font=font(21,550),fill='#a7badc',anchor='rt')
for i,(shot,title) in enumerate([('splash','00.000   /   Opening'),('phone','02.100   /   Profile'),('construction','03.333   /   Construction'),('gradient','04.500   /   Gradient')]):
 x=24+i%2*808;y=80+i//2*498
 dest.paste(Image.open(root/(shot+'.png')).resize((792,446),1),(x,y))
 d.text((x+2,y+455),title,font=font(22,540),fill='#dce9ff')
dest.save('out/review/v9.png')
with open('out/sync-report.md','a') as o:
 o.write(Path('motion/checks.md').read_text())

proof=Image.new('RGB',(4*394+10,4*254+10),'#10131B')
d=ImageDraw.Draw(proof)
for n in range(16):
 x=10+394*(n%4)
 y=10+254*(n//4)
 proof.paste(pics[n],(x,y))
 d.text((x,y+220),f'{n:02}    {n/30:.3f}s    '+('Splash' if n<12 else 'Pill row'),fill='white' if n<12 else '#8aabff',font=f)
proof.save(root/'opening.png')
