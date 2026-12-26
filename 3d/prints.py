"""Turn Blender renders into two-tone halftone prints (public/prints) and compress the quiet screens (public/screens)."""
import os
import numpy as np
from PIL import Image, ImageFilter, ImageOps
H=os.path.dirname(os.path.abspath(__file__)); R=f'{H}/renders'; P=f'{H}/../public/prints'; S=f'{H}/../public/screens'
os.makedirs(P,exist_ok=True); os.makedirs(S,exist_ok=True)
hexrgb=lambda h:np.array([int(h[i:i+2],16) for i in (1,3,5)],float)
TONE={'iris':('#1d1d2b','#8f9cdc','#d9dffc'),'sky':('#14262a','#7fb0ba','#d6ecf0'),'sage':('#182318','#83a883','#d9ead6'),'amber':('#2a2113','#c9a566','#f6e6c0')}
# name: render, tone, zoom, centre x, centre y
JOBS={'payflow':('work-payflow','iris',1.75,.44,.40),'careloop':('work-careloop','sage',1.7,.5,.45),'stackly':('work-stackly','amber',1.5,.5,.42),
      'integrations':('integrations','amber',1.7,.55,.5),'ai':('ai','iris',2.0,.5,.5),'backend':('backend','sky',1.9,.5,.5),'data':('data','sage',1.6,.55,.45)}
W,Ht=1200,1040; CELL=6
def field(name,zoom,cx,cy,w=W,h=Ht):
    im=Image.open(f'{R}/final/{name}.png').convert('RGBA'); im=im.crop(im.getchannel('A').point(lambda v:255 if v>90 else 0).getbbox())
    k=max(w/im.width,h/im.height)*zoom*.75; im=im.resize((round(im.width*k),round(im.height*k)),Image.LANCZOS)
    y=np.linspace(.46,.16,h)[:,None]*np.ones((1,w)); bg=Image.fromarray((y*255).astype('uint8')).convert('RGBA')
    bg.alpha_composite(im,(0,0),(0,0)) if False else bg.paste(im,(round(w/2-im.width*cx),round(h/2-im.height*cy)),im)
    return np.asarray(ImageOps.autocontrast(bg.convert('L'),cutoff=1),float)/255
def screen(v,cell):
    """Soft dot screen: dots grow with brightness."""
    h,w=v.shape; yy,xx=np.mgrid[0:h,0:w]; a=np.pi/4; u=(xx*np.cos(a)+yy*np.sin(a))/cell; t=(yy*np.cos(a)-xx*np.sin(a))/cell
    dot=(np.cos(2*np.pi*u)+np.cos(2*np.pi*t))/4+.5
    return np.clip((v-(1-dot))*3+.5,0,1)
for n,(src,tone,z,cx,cy) in JOBS.items():
    v=field(src,z,cx,cy); m=np.clip(.62*v+.38*screen(v,CELL)*(.35+v),0,1)[...,None]; d,c,l=map(hexrgb,TONE[tone])
    rgb=np.where(m<.5,d+(c-d)*m*2,c+(l-c)*(m-.5)*2)
    Image.fromarray(rgb.astype('uint8')).save(f'{P}/{n}.webp',quality=62,method=6)
# Dot-matrix art for the dark footer: discrete dots on transparency
for n,(src,z,cx,cy) in {'foot-left':('tier-3',1.25,.5,.5),'foot-right':('backend',1.7,.45,.5)}.items():
    w,h,c=720,960,12; im=Image.open(f'{R}/final/{src}.png').convert('RGBA'); im=im.crop(im.getchannel('A').point(lambda v:255 if v>90 else 0).getbbox())
    k=max(w/im.width,h/im.height)*z*.8; im=im.resize((round(im.width*k),round(im.height*k)),Image.LANCZOS); bg=Image.new('RGBA',(w,h),'#000'); bg.paste(im,(round(w/2-im.width*cx),round(h/2-im.height*cy)),im)
    v=np.asarray(ImageOps.autocontrast(bg.convert('L')).resize((w//c,h//c),Image.BOX),float)/255
    yy,xx=np.mgrid[0:h,0:w]; r=np.hypot(xx%c-c/2+.5,yy%c-c/2+.5); s=np.kron(np.sqrt(v),np.ones((c,c)))*c*.42
    al=np.clip(s-r+.5,0,1)*np.where(s>1.1,1,0)*(.25+.75*np.kron(v,np.ones((c,c)))); out=np.zeros((h,w,4),'uint8'); out[...,:3]=(148,139,122); out[...,3]=(al*255).astype('uint8')
    Image.fromarray(out,'RGBA').save(f'{P}/{n}.webp',quality=60,alpha_quality=70,method=6)
for n in ('pay','care','book','done'): Image.open(f'{R}/quiet/{n}.png').convert('RGB').save(f'{S}/{n}.webp',quality=86,method=6)
for d in (P,S): print(d.split('/')[-1],{f:os.path.getsize(f'{d}/{f}')//1024 for f in os.listdir(d)})
