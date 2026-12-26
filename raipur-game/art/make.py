import json
g=json.load(open('g.json')); INK='#1c1410'; Y='#ffc21a'; R='#c1272d'; P='#fff6e3'
def glyphs(k): return ''.join(f'<path transform="translate({0})" d="{a[3]}"/>' if 0 else f'<path d="{a[3]}"/>' for a in g[k]['g'])
def bar(x0,x1,y0=-634,y1=-494,step=150,sl=70):
    s=f'<rect x="{x0}" y="{y0}" width="{x1-x0}" height="{y1-y0}" rx="14" fill="{INK}"/>'; d=''; x=x0+34; a=y0+24; b=y1-24
    while x+step/2+sl<x1-10: d+=f'M{x:.0f} {b}l{sl} {a-b}h{step/2:.0f}l{-sl} {b-a}z'; x+=step
    return s+f'<path fill="{Y}" d="{d}"/>'
def auto(x,y,k):
    return f'''<g transform="translate({x} {y}) scale({k})"><path fill="#f7b500" d="M34-92V-246H336V-128H436V-250L522-254C574-232 598-176 592-108L560-84H60Z"/><path fill="{INK}" d="M34-236C30-372 48-446 128-452H404C452-450 474-428 490-392L540-250H492L446-388H214V-236Z"/><path fill="{INK}" d="M34-176H336V-152H34ZM336-140H440V-84H336Z"/><path fill="#12714a" d="M296-236C292-306 324-326 366-322C404-318 414-290 424-262L486-238L478-206L398-220L396-140H296Z"/><circle cx="372" cy="-354" r="36" fill="#8a5230"/><path fill="{INK}" d="M336-352A37 37 0 0 1 409-358L372-362Z"/><circle cx="574" cy="-190" r="21" fill="{P}"/><g fill="{INK}"><circle cx="136" cy="-66" r="68"/><circle cx="502" cy="-62" r="64"/></g><g fill="{P}"><circle cx="136" cy="-66" r="29"/><circle cx="502" cy="-62" r="27"/></g></g>'''
word=f'<g fill="currentColor">{glyphs("word")}</g>'+bar(-130,3230)+auto(560,-634,.92)
SUB=lambda c: f'<g fill="{c}" class="l2">{glyphs("sub")}</g>' # the second name
VB='-140 -1070 3380 1920'
sym=f'<symbol id="logo" viewBox="{VB}">{word}{SUB("currentColor")}</symbol>'; open('logo-symbol.svg','w').write(sym.replace(auto(560,-634,.92),'<use href="#auto" x="560" y="-1052.5" width="578" height="418.5"/>')+f'<symbol id="auto" viewBox="0 -455 628 455">{auto(0,0,1)}</symbol>')
def svg(vb,b,extra=''): return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}" {extra}>{b}</svg>'
open('logo.svg','w').write(svg(VB,word+SUB(INK),f'color="{R}"')); open('logo-light.svg','w').write(svg(VB,word+SUB(Y),f'color="{P}"'))
icon=f'<rect width="512" height="512" fill="{R}"/><path d="M0 0H512V236H0Z" fill="#ffc21a"/><g transform="translate(118 508) scale(.44)"><g transform="translate(116 0)"/></g>'
# letter hangs from the road
k=.43; bx=256-213*k
icon+=f'<g transform="translate({bx} 478) scale({k})" fill="{P}">{glyphs("ra")}</g>'
icon+=f'<g transform="translate(0 {478+0})">'+bar(-40,560,-292,-212,74,34).replace('rx="14"','')+'</g>'+auto(136,188,.4)
open('icon.svg','w').write(svg('0 0 512 512',icon))
html=f'''<body style="margin:0;font:0/0 a"><div style="display:flex;flex-wrap:wrap;width:1400px">
<div style="background:{Y};padding:30px"><img src="logo.svg" width="600"></div><div style="background:{R};padding:30px"><img src="logo-light.svg" width="600"></div>
<div style="background:{P};padding:20px"><img src="logo.svg" width="260"></div><img src="icon.svg" width="300"><img src="icon.svg" width="96" style="margin:10px;border-radius:20px;height:96px"><img src="icon.svg" width="48" style="margin:10px;height:48px"><img src="icon.svg" width="24" style="margin:10px;height:24px"></div>'''
open('t.html','w').write(html)

big=icon.replace('<rect width="512" height="512"','<rect x="-90" y="-90" width="692" height="692"').replace('M0 0H512V236H0Z','M-90 -90H602V236H-90Z').replace(bar(-40,560,-292,-212,74,34).replace('rx="14"',''),bar(-114,626,-292,-212,74,34).replace('rx="14"',''))
open('icon-mask.svg','w').write(svg('-80 -80 672 672',big))
