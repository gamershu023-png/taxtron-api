import uharfbuzz as hb, io, json
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen
f=TTFont('/home/user/taxtron-api/guard/raipur/fonts/baloo-dev.woff2'); f.flavor=None
if 'fvar' in f: f=instantiateVariableFont(f,{'wght':800})
b=io.BytesIO(); f.save(b); b=b.getvalue(); face=hb.Face(b); font=hb.Font(face); gs=f.getGlyphSet(); order=f.getGlyphOrder()
def run(t,s=1,X=0,Y=0): # s, X, Y: size and place
    u=hb.Buffer(); u.add_str(t); u.guess_segment_properties(); hb.shape(font,u); x=0; out=[]
    for i,p in zip(u.glyph_infos,u.glyph_positions):
        n=order[i.codepoint]; pen=SVGPathPen(gs,lambda v:str(round(v))); gs[n].draw(TransformPen(pen,(s,0,0,-s,X+(x+p.x_offset)*s,Y-p.y_offset*s))); bp=BoundsPen(gs); gs[n].draw(bp); out.append([n,x+p.x_offset,bp.bounds,pen.getCommands()]); x+=p.x_advance
    return x,out
r={}
for k,t in dict(word='रइपुरिहा',ra='र',sub='छत्तीसगढ़िया सफर').items():
    w,o=run(t,*((.41,1550-7005*.205,745) if k=='sub' else ())); r[k]={'w':w,'g':o}; print(k,w); [print('  ',a[0],a[1],a[2]) for a in o]
print(f['head'].unitsPerEm); json.dump(r,open('g.json','w'))
