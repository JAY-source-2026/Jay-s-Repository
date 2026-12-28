from pathlib import Path
import base64
import re

root=Path(__file__).resolve().parent
html=(root/'comparison.template.html').read_text()
for page in ['home','archive']:
    for original in [False,True]:
        for device,width in [('desktop',1366),('mobile',390)]:
            name=page+('-original' if original else '')
            token=(page+('_original' if original else '')+'_'+device).upper()
            data=base64.b64encode((root/'review'/f'{name}-{width}.jpg').read_bytes()).decode()
            html=html.replace('src="'+token+'"','src="data:image/jpeg;base64,'+data+'"')
assert len(html.encode())<1024*1024
assert not re.search(r'src="[A-Z_]+"',html)
(root/'review/comparison.html').write_text(html)
print('Comparison bytes:',len(html.encode()))
