import pathlib as _pl; _SRC = next(str(p) for p in _pl.Path(__file__).resolve().parents if (p / 'site').is_dir())   # src/ 目录，放在哪儿都行
import sys
from PIL import Image
o,c,*f=sys.argv[1:]; c=int(c); d=_SRC + '/shots/battle/'
I=[Image.open(d+x+'.png').convert('RGB') for x in f if __import__('os').path.exists(d+x+'.png')]; w,h=I[0].size; S=Image.new('RGB',(w*c,h*-(-len(I)//c)))
for i,x in enumerate(I): S.paste(x,(i%c*w,i//c*h))
S.save(d+o+'.png')
