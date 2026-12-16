"""Generate original Shift 07 urban art. Requires Pillow and NumPy."""
from pathlib import Path
import math
import random

import numpy as np
from PIL import Image, ImageDraw, ImageFont

OUT = Path(__file__).resolve().parent
SEED = 733150
N = np.random.default_rng(SEED)
R = random.Random(SEED)
def face(size):
    for name in ('DejaVuSans-Bold.ttf','LiberationSans-Bold.ttf'):
        try:
            return ImageFont.truetype(name,size)
        except OSError:
            pass
    return None

def noise(w, h, gx, gy=None):
    """Periodic value noise with smooth interpolation and no edge seams."""
    gy = gy or gx
    grid = N.random((gy, gx))
    x, y = np.meshgrid(np.arange(w)*gx/w, np.arange(h)*gy/h)
    ix, iy = x.astype(int), y.astype(int)
    tx, ty = x-ix, y-iy
    tx *= tx*(3-2*tx)
    ty *= ty*(3-2*ty)
    a = grid[iy, ix]*(1-tx)+grid[iy, (ix+1)%gx]*tx
    b = grid[(iy+1)%gy, ix]*(1-tx)+grid[(iy+1)%gy, (ix+1)%gx]*tx
    return a*(1-ty)+b*ty-.5

def raster(array):
    return Image.fromarray(np.uint8(np.clip(array, 0, 255)))

def save(name, im, q):
    im.save(OUT/(name+'.webp'), 'WEBP', quality=q, method=6)

def surface(slabs=False):
    """R is albedo relief, G water/reflection and B reflection perturbation."""
    w=768
    x,y=np.meshgrid(np.arange(w),np.arange(w))
    coarse=noise(w,w,7)
    mid=noise(w,w,26)
    fine=noise(w,w,109)
    grit=N.normal(0,1,(w,w))
    if slabs:
        row=y//128
        u=(x+(row%2)*64)%128
        v=y%128
        joint=np.minimum.reduce([u,128-u,v,128-v])
        groove=np.maximum(0,(3-joint)/3)
        face=N.random((6,6))[row,((x+(row%2)*64)//128)%6]-.5
        a=112+coarse*13+mid*18+fine*15+grit*3+face*13-44*groove+12*(joint==4)
        g=44+coarse*35+mid*16
        b=124+coarse*19+mid*20+fine*17
    else:
        # Tar ribbons are thin and irregular and themselves wrap horizontally.
        line=np.mod(y-(.47*w+72*np.sin(x/w*math.tau)+13*np.cos(x/w*math.tau*3)),w)
        d=np.minimum(line,w-line)
        repair=np.exp(-d*.33)*(coarse+.52)
        # Sparse damp areas rather than a repeating continuous mirror.
        patch=np.maximum(0,coarse+.38*mid-.12)
        a=112+coarse*22+mid*20+fine*42+grit*7-35*repair-34*patch
        g=38+coarse*32+mid*24+patch*207
        b=122+mid*25+fine*34
    save('slabs' if slabs else 'street',raster(np.stack([a,g,b],axis=-1)),85)

def window(im,x,y,w,h,mode,seed=0):
    d=ImageDraw.Draw(im)
    d.rectangle((x-5,y-5,x+w+5,y+h+5), fill=(82,81,74))
    d.rectangle((x-4,y-4,x+w+3,y+h+2), fill=(35,37,35))
    rng=random.Random(seed)
    dark=[(45,59,61),(51,66,73),(45,60,67),(56,65,58)][mode]
    light=[(110,139,145),(132,162,183),(118,138,143),(101,122,134)][mode]
    for j in range(h):
        f=j/max(1,h)
        d.line((x,y+j,x+w,y+j), fill=tuple(int(light[k]*(1-f)+dark[k]*f) for k in range(3)))
    if mode in (0,2):
        inside=(178,139,91) if rng.random()<.30 else (70,75,67)
        d.rectangle((x+4,y+h*.51,x+w-5,y+h-5),fill=inside)
        for k in range(4):
            q=x+w*.17*(k+1)
            d.line((q,y+h*.52,q,y+h-4),fill=(83,75,62),width=1)
    else:
        for i in range(3):
            a=x+rng.randint(1,max(2,w//2))
            j=y+int(h*(.5+i*.12))
            d.line((a,j,min(x+w-2,a+rng.randint(5,max(8,w//2))),j),fill=(106,120,125),width=2)
        for k in range(7):
            xx=x+rng.randint(4,max(5,w-14))
            yy=y+int(h*(.38+rng.random()*.56))
            d.rectangle((xx,yy,xx+rng.randint(5,13),yy+2),fill=(105,116,119))
        if mode==1:
            d.line((x+1,y+h*.34,x+w-1,y+h*.24),fill=(125,147,157),width=2)
            d.line((x+1,y+h*.36,x+w-1,y+h*.26),fill=(108,132,147),width=2)
    d.line((x,y+h*0.52,x+w,y+h*0.52),fill=(49,52,49),width=3)
    d.line((x+w/2,y,x+w/2,y+h),fill=(40,48,48),width=4)
    d.line((x+w/2+2,y,x+w/2+2,y+h),fill=(140,143,131),width=1)
    d.line((x-7,y+h+4,x+w+7,y+h+4),fill=(156,146,132),width=3)

def walls():
    u=512
    atlas=Image.new('RGB',(u*2,u*2))
    tints=[(150,101,77),(96,123,136),(177,164,141),(106,110,111)]
    for i,tint in enumerate(tints):
        dx=noise(u,u,8)*28+noise(u,u,35)*13+N.normal(0,1.9,(u,u))
        im=raster(np.array(tint)[None,None,:]+dx[:,:,None])
        d=ImageDraw.Draw(im)
        if i==0:
            row=22; col=61
            for y in range(0,u,row):
                d.line((0,y,u,y),fill=(153,132,107),width=3)
                for x in range(-col-(y//row%2)*31,u,col):
                    v=R.randint(-14,14)
                    d.rectangle((x+2,y+2,x+col-3,y+row-3),fill=(156+v,102+v,74+v))
                    d.line((x+1,y+row-3,x+col-2,y+row-3),fill=(118+v,78+v,58+v),width=2)
        elif i==1:
            d.rectangle((0,0,u,48),fill=(61,86,105))
            d.rectangle((0,u-57,u,u),fill=(72,91,104))
            for x in [9,167,340,501]:
                d.line((x,0,x,u),fill=(159,171,172),width=6)
        elif i==2:
            for x in (4,250,507):
                d.line((x,0,x,u),fill=(118,115,106),width=3)
                d.line((x+4,0,x+4,u),fill=(192,177,154),width=2)
            for x in (110,410):
                for y in range(38,431,21):
                    d.line((x-3,y,x+14,y+R.randint(9,24)),fill=(147,145,127),width=2)
        else:
            for x in range(0,u,32):
                d.line((x,0,x,u),fill=(76,83,86),width=2)
                d.line((x+2,0,x+2,u),fill=(136,137,135),width=1)
        for y in (22,463,488):
            d.rectangle((0,y,u,y+8),fill=((125,119,107),(112,131,138),(146,134,115),(69,74,78))[i])
            d.line((0,y+1,u,y+1),fill=(193,179,161),width=2)
        ww=([139,139,133,156])[i]
        for x in (52,320) if i==3 else (48,304):
            window(im,x,83,ww,291,i,x+i)
            if i==2:
                d.rounded_rectangle((x+ww-7,383,x+ww+55,413),radius=3,fill=(139,139,127),outline=(87,91,87),width=2)
                for l in range(389,411,4):
                    d.line((x+ww+2,l,x+ww+49,l),fill=(103,106,99),width=1)
                d.line((x+ww+51,416,x+ww+51,431,x+ww+43,438),fill=(79,85,78),width=2)
        if i in (0,2):
            for x in (26,229,480):
                d.line((x,56,x,467),fill=(81,76,65),width=3)
                d.line((x+3,56,x+3,467),fill=(154,138,119),width=1)
        # Add restrained high-frequency grit back after drawing brick and metal.
        arr=np.asarray(im,dtype=float)+N.normal(0,1.8,(u,u))[:,:,None]+noise(u,u,30)[:,:,None]*5
        atlas.paste(raster(arr),((i%2)*u,(i//2)*u))
    save('walls',atlas,88)

def sign(d, x,y,kind,c):
    # Vector shop marks designed to read from a moving vehicle.
    if kind==0:
        d.arc((x-22,y-5,x+20,y+19),0,180,fill=c,width=6)
        d.arc((x+15,y-1,x+31,y+12),-85,95,fill=c,width=4)
        d.line((x-26,y+20,x+29,y+20),fill=c,width=4)
        for k in (-9,2,12):d.arc((x+k-8,y-18,x+k+8,y+5),190,285,fill=c,width=3)
    elif kind==1:
        for k in (0,11,22):d.line((x-25,y-15+k,x+25,y-15+k),fill=c,width=5)
        d.rectangle((x-27,y-21,x+27,y+17),outline=c,width=3)
    elif kind==2:
        for xx in (x-12,x+11):
            d.ellipse((xx-12,y-11,xx+9,y+10),outline=c,width=4)
        d.arc((x-22,y-25,x+20,y+18),200,345,fill=c,width=3)
    else:
        d.line((x-20,y+17,x+20,y-16),fill=c,width=8)
        d.arc((x+5,y-23,x+28,y+1),0,260,fill=c,width=5)
        d.ellipse((x-27,y+9,x-12,y+24),outline=c,width=4)

def shops():
    w,h=640,416
    atlas=Image.new('RGB',(w*2,h*2))
    base=[(98,86,75),(85,104,101),(113,105,66),(85,96,116)]
    signcolor=[(137,82,60),(49,109,98),(154,133,65),(55,87,126)]
    trim=[(222,177,129),(145,208,182),(229,199,116),(166,195,222)]
    glass=[(158,153,124),(129,169,170),(174,165,101),(124,148,166)]
    for i,b in enumerate(base):
        a=np.array(b)[None,None,:]+noise(w,h,26)[:,:,None]*19+N.normal(0,2.,(h,w))[:,:,None]
        im=raster(a)
        d=ImageDraw.Draw(im)
        d.rectangle((11,16,w-12,80),fill=signcolor[i],outline=(48,53,49),width=6)
        d.line((15,18,w-15,18),fill=trim[i],width=2)
        font=face(33)
        for u in (90,w-90):
            d.line((u-27,47,u+27,47),fill=trim[i],width=3)
        sign(d,w//2-104 if font else w//2,48,i,trim[i])
        if font:
            d.text((w//2+16,48),['КОФЕ','МАРКЕТ','ОПТИКА','СЕРВИС'][i],font=font,anchor='mm',fill=trim[i])
        d.rectangle((13,91,w-12,385),fill=(47,51,46),outline=(112,113,102),width=3)
        for k in range(5):
            x=22+k*121; L=113
            if i==3 and k!=2:
                d.rectangle((x,109,x+L,357),fill=(104,112,117))
                for y in range(115,356,6):
                    d.line((x,y,x+L,y),fill=(74,85,93),width=2)
                    d.line((x,y+2,x+L,y+2),fill=(137,144,141),width=1)
            else:
                g=glass[i]
                for y in range(109,359):
                    f=(y-109)/250
                    rgb=tuple(int(g[j]*(.97-.34*f)+f*14) for j in range(3))
                    d.line((x,y,x+L,y),fill=rgb)
                for y in (187,240,290,344):
                    d.line((x+10,y,x+L-12,y),fill=(76,64,55),width=5)
                    for j in range(5):
                        xx=x+15+j*16; hh=R.randint(7,22)
                        wc=R.choice([(162,101,72),(102,147,128),(203,169,110),(128,123,83),(161,152,132)])
                        d.rectangle((xx,y-hh,xx+11,y-3),fill=wc)
                for j in (0,1):
                    xx=x+3+j*49
                    d.line((xx,169,xx+46,123),fill=(179,182,155),width=2)
                d.line((x+5,213,x+L-4,213),fill=(66,68,61),width=5)
                if k==2:d.rounded_rectangle((x+L-18,278,x+L-12,321),radius=3,fill=(216,196,157))
            d.line((x-3,104,x-3,370),fill=(115,108,95),width=5)
        d.rectangle((13,364,w-13,382),fill=(100,91,77))
        d.line((13,364,w-13,364),fill=(174,157,129),width=3)
        d.line((14,105,w-13,105),fill=trim[i],width=3)
        atlas.paste(im,((i%2)*w,(i//2)*h))
    save('shops',atlas,89)

def sky():
    w,h=1536,768
    x,y=np.meshgrid(np.arange(w)/w,np.arange(h)/h)
    # Sky sphere uses v=.60 as horizon; water and glass sample the same image.
    horizon=np.exp(-((y-.585)/.105)**2)
    east=np.exp(-(np.minimum(abs(x-.566),1-abs(x-.566))/.19)**2)
    t=np.minimum(1,y/.615)
    zen=np.array([54,103,158]); haz=np.array([187,200,198])
    color=(1-t[:,:,None])*zen+t[:,:,None]*haz
    color+=horizon[:,:,None]*east[:,:,None]*np.array([60,25,-35])
    height=np.maximum(0,.61-y)
    cloud=noise(w,h,12,30)+.43*noise(w,h,28,69)+.18*noise(w,h,71,150)
    cover=np.clip((cloud-(.085+height*.31))*2.45,0,.79)*np.clip(height*51,0,1)
    high=np.array([224,231,228])+east[:,:,None]*horizon[:,:,None]*np.array([27,2,-33])
    color=color*(1-cover[:,:,None])+high*cover[:,:,None]
    sun_d=((np.minimum(abs(x-.566),1-abs(x-.566))/.018)**2+((y-.565)/.030)**2)**.5
    glow=np.exp(-sun_d*1.52)*.62+np.clip((.35-sun_d)*31,0,1)*.86
    color=color*(1-glow[:,:,None])+np.array([255,245,199])*glow[:,:,None]
    low=np.clip((y-.605)*1.95,0,.72)
    color=color*(1-low[:,:,None])+np.array([94,129,148])*low[:,:,None]
    im=raster(color)
    # Very distant horizon silhouettes. Their tops and density follow the haze.
    d=ImageDraw.Draw(im)
    for layer in (0,1):
        yy=int((.619+layer*.025)*h)
        clr=[(153,168,173),(123,151,161)][layer]
        x0=0
        while x0<w:
            ww=R.randint(5,20)
            hh=R.randint(2,14+layer*7)
            d.rectangle((x0,yy-hh,min(x0+ww,w-1),yy+4),fill=clr)
            if ww>=13 and hh>=12 and R.random()>.48:
                d.rectangle((x0+2,yy-hh-2,min(x0+ww-3,w-1),yy-hh+1),fill=clr)
                d.line((x0+3,yy-hh+4,min(x0+ww-4,w-1),yy-hh+4),fill=(156,175,180),width=1)
            if R.random()>.87:d.line((x0+ww//2,yy-hh-5,x0+ww//2,yy-hh),fill=clr)
            x0+=ww+R.randint(1,5)
    save('sky',im,87)

if __name__=='__main__':
    surface()
    surface(True)
    walls()
    shops()
    sky()

