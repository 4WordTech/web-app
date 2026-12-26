"""Contact sheet: python sheet.py out.png dir name[:bg] ..."""
import sys; from PIL import Image
out,d,*ns=sys.argv[1:]; W=640; cols=3; rows=(len(ns)+cols-1)//cols; S=Image.new('RGB',(W*cols,W*rows),'#fff')
for i,n in enumerate(ns):
    n,_,bg=n.partition(':'); im=Image.open(f'{d}/{n}.png').convert('RGBA'); im.thumbnail((W-10,W-10)); t=Image.new('RGBA',(W-6,W-6),'#'+(bg or 'F1F5F9'))
    t.alpha_composite(im,((W-6-im.width)//2,(W-6-im.height)//2)); S.paste(t.convert('RGB'),((i%cols)*W+3,(i//cols)*W+3))
S.save(out)
