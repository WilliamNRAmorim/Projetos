# Miniatura 1280x720 dos longos novos no mesmo estilo das coletâneas
# (painel preto com duas palavras, selo branco, quadro do vídeo à direita com barra na cor do episódio).
# uso: python miniatura_longo.py video.mp4 saida.png --t=683.5 --cx=930 --cy=520 --l1=NÃO --l2=OLHE --selo="HISTÓRIA COMPLETA" --cor=#E8892B
import sys, cv2
from PIL import Image, ImageDraw, ImageFont

a = dict(x.lstrip('-').split('=', 1) for x in sys.argv[3:])
video, saida = sys.argv[1], sys.argv[2]
INK, PAPER, AC = (12, 12, 12), (240, 238, 232), a.get('cor', '#FF4422')
FONTE = 'C:/Windows/Fonts/ariblk.ttf'

v = cv2.VideoCapture(video); v.set(cv2.CAP_PROP_POS_MSEC, float(a['t']) * 1000); ok, f = v.read(); assert ok, 'quadro não lido'
q = Image.fromarray(cv2.cvtColor(f, cv2.COLOR_BGR2RGB))
X0, W, H = 600, 680, 720
ch = int(a.get('ch', 800)); cw = ch * W // H; cx, cy = int(a['cx']), int(a['cy'])
q = q.crop((cx - cw // 2, cy - ch // 2, cx + cw // 2, cy + ch // 2)).resize((W, H), Image.LANCZOS)

m = Image.new('RGB', (1280, 720), INK); m.paste(q, (X0, 0)); d = ImageDraw.Draw(m)
d.rectangle((X0 - 14, 0, X0, 720), fill=AC)

def caber(txt, larg, alt_max):
    for s in range(alt_max, 20, -4):
        fo = ImageFont.truetype(FONTE, s)
        if d.textlength(txt, font=fo) <= larg: return fo
    return fo

for txt, y, cor, alt in ((a['l1'], 40, PAPER, 200), (a['l2'], 290, AC, 200)):
    fo = caber(txt, 530, alt); d.text((38, y), txt, font=fo, fill=cor)
d.rectangle((38, 580, 560, 688), fill=PAPER)
fo = caber(a.get('selo', 'HISTÓRIA COMPLETA'), 480, 64)
d.text((299, 634), a.get('selo', 'HISTÓRIA COMPLETA'), font=fo, fill=INK, anchor='mm')
m.save(saida); print('ok', saida)
