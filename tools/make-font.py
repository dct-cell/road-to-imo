# 标题字体「得意黑」只留游戏里用得到的字：
#   python3 tools/make-font.py SmileySans-Oblique.ttf     需要 pip install fonttools brotli
# 字体来自 https://github.com/atelier-anchor/smiley-sans ，SIL OFL 1.1 许可。
import re,sys,pathlib,subprocess
from fontTools import subset
from fontTools.ttLib import TTFont
root=pathlib.Path(__file__).resolve().parent.parent/'src'
files=[*root.glob('ui/*.js'),*root.glob('core/*.js'),root/'main.js',*root.glob('data/routes*.js'),*root.glob('data/calendar*.js'),*(root/'data'/f for f in ('locales.js','heroes.js','regions.js','info.js','extra-slots.js')),root/'story/scenes.js',root/'core/cast.js']
text=''
for f in files:
    s=f.read_text('utf8') if f.exists() else ''
    if f.name=='scenes.js': s=''.join(re.findall(r'title["\']?\s*:\s*\{[^}]*\}|title["\']?\s*:\s*\[[^\]]*\]',s))
    text+=re.sub(r'(^|\s)//.*','',s)
# 人名在数据表里是压缩过的，跑一遍再取。
text+=subprocess.run(['node',str(root.parent/'tools/title-names.mjs')],capture_output=True,text=True,check=True).stdout
chars={c for c in text if '\u3400'<=c<='\u9fff' or c in '，。、？！：；「」（）《》·—…　％'}|{chr(i) for i in range(32,127)}|set('−×–’‘“”éèóíáñüöçãâêôÉ')
opt=subset.Options();opt.flavor='woff2';opt.layout_features=['kern','liga','calt','palt','lnum','tnum'];opt.name_IDs=[0,1,2,13,14];opt.desubroutinize=True
font=subset.load_font(sys.argv[1],opt);have=set(font.getBestCmap());s=subset.Subsetter(opt);s.populate(unicodes=[ord(c) for c in chars]);s.subset(font)
# 许可规定：改过的字体不能再用原名。
for n in font['name'].names:
    if n.nameID==1: n.string='Road Title'
out=root/'fonts/title.woff2';out.parent.mkdir(exist_ok=True);subset.save_font(font,str(out),opt)
print(len(chars),'字，字体里没有：',''.join(sorted(c for c in chars if ord(c) not in have)),f'{out.stat().st_size/1024:.0f} KB')
