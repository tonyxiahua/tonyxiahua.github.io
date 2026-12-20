"""Build the display subset with fonttools and brotli. Supply the OFL NotoSerifSC[wght].ttf as argv[1]."""
from pathlib import Path
import re,sys
from fontTools.ttLib import TTFont
from fontTools import subset
from fontTools.varLib.instancer import instantiateVariableFont
text = '文章目录全部精选归档搜索标签分类关于友链技术汽车生活随笔下一篇上一篇相关文章继续阅读这一年首页没有找到该页面返回笔记小记从早到晚给充电器换个颜色四行命令跑起转学的暑假给博客搬家。'
for page in Path('source').rglob('*.md'):
    text += ''.join(re.findall(r'^(?:title: |lines: |## )(.+)$',page.read_text(),re.M))
text += ''.join(chr(i) for i in range(32,127))
font=TTFont(sys.argv[1])
options=subset.Options()
options.layout_features=['kern','liga','locl','palt']
subsetter=subset.Subsetter(options=options)
subsetter.populate(text=text)
subsetter.subset(font)
font=instantiateVariableFont(font,{'wght': (600,900)},inplace=True)
font.flavor='woff2'
font.save('themes/folio/source/folio/serif.woff2')
