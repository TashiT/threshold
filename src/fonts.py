# Cuts the headline font down to the letters the page uses.
import os,glob
from fontTools import subset
from fontTools.ttLib import TTFont
here=os.path.dirname(os.path.abspath(__file__));nm=os.environ.get('NM',os.path.join(here,'../node_modules'))
src=[x for x in glob.glob(nm+'/@fontsource-variable/stix-two-text/files/*latin-wght-normal.woff2') if 'latin-ext' not in x][0]
f=TTFont(src);want=set(range(32,127))|{0x2019,0x2018,0x201c,0x201d,0xd7,0x2212}
missing=[hex(c) for c in want if c not in f.getBestCmap()]
if missing:raise SystemExit('not in the font: '+str(missing))
op=subset.Options();op.flavor='woff2';op.layout_features=['*'];s=subset.Subsetter(op);s.populate(unicodes=want);s.subset(f);f.flavor='woff2';f.save(os.path.join(here,'fonts/text.woff2'));print('text.woff2',os.path.getsize(os.path.join(here,'fonts/text.woff2')))
