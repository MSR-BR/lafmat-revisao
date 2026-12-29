"""Generate an unsigned LAFMAT certificate from verified JSON; no signature asset."""
import argparse
import json
from datetime import date
from pathlib import Path
from xml.sax.saxutils import escape
from reportlab.pdfgen import canvas
from reportlab.lib.pagesizes import A4, landscape
from reportlab.lib.colors import HexColor
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import Paragraph
from reportlab.lib.styles import ParagraphStyle

ROOT = Path(__file__).resolve().parents[2]
FONTS = Path('/System/Library/Fonts/Supplemental')
for name, filename in [('Sans', 'Arial.ttf'), ('SansBold', 'Arial Bold.ttf'),
                       ('Serif', 'Georgia.ttf'), ('SerifBold', 'Georgia Bold.ttf')]:
    pdfmetrics.registerFont(TTFont(name, str(FONTS / filename)))
TEAL = HexColor('#124F58')
INK = HexColor('#1A3138')
GREY = HexColor('#4C6065')
GOLD = HexColor('#B08A49')


def human_date(value):
    dt = date.fromisoformat(value)
    return f'{dt:%B} {dt.day}, {dt.year}'


def make(data, target):
    for key in ['recipient', 'affiliation', 'talk_title', 'event_date', 'issued_date',
                'signatory', 'signatory_role', 'evidence']:
        if not data.get(key):
            raise ValueError(f'Missing verified field: {key}')
    if date.fromisoformat(data['event_date']) > date.fromisoformat(data['issued_date']):
        raise ValueError('Cannot certify a future talk')
    target = Path(target)
    target.parent.mkdir(parents=True, exist_ok=True)
    w, h = landscape(A4)
    c = canvas.Canvas(str(target), pagesize=(w, h), pageCompression=1)
    c.setTitle(f'LAFMAT - Certificate of Appreciation - {data["recipient"]}')
    c.setAuthor('LAFMAT Network')
    c.setSubject('Unsigned certificate of an online seminar; signature to be added by Luis.')
    c.setFillColor(HexColor('#FFFFFF'))
    c.rect(0, 0, w, h, fill=1, stroke=0)
    c.setFillColor(TEAL)
    c.rect(0, 0, 16, h, fill=1, stroke=0)
    c.setStrokeColor(GOLD)
    c.setLineWidth(0.7)
    c.rect(29, 26, w-58, h-52, fill=0, stroke=1)
    c.setFillColor(HexColor('#F0F6F5'))
    p = c.beginPath()
    p.moveTo(w-105, h-27)
    p.lineTo(w-30, h-27)
    p.lineTo(w-30, h-102)
    p.close()
    c.drawPath(p, fill=1, stroke=0)
    c.drawImage(str(ROOT/'dist/assets/logo.png'), 57, h-126,
                width=80, height=80, mask='auto')

    def text(value, y, font='Sans', size=12, color=INK, center=True, x=None):
        c.setFillColor(color)
        c.setFont(font, size)
        if center:
            c.drawCentredString(w/2 if x is None else x, y, value)
        else:
            c.drawString(x or 64, y, value)

    def paragraph(value, top, width, font, size, color, leading=None):
        style = ParagraphStyle('certificate', fontName=font, fontSize=size,
                               leading=leading or size*1.35, alignment=1, textColor=color)
        p = Paragraph(escape(value), style)
        _, ph = p.wrap(width, h)
        p.drawOn(c, (w-width)/2, top-ph)
        return top-ph

    names = [
        'Latin American Network of Condensed Matter Physics and Materials Science',
        'Red Latinoamericana de Física de Materia Condensada y Ciencia de Materiales',
        'Rede Latino-Americana de Física da Matéria Condensada e Ciência de Materiais',
    ]
    for i, name in enumerate(names):
        text(name, h-62-i*15, 'Sans', 9, GREY, x=470)
    c.setStrokeColor(GOLD)
    c.line(175, h-118, w-64, h-118)
    text('CERTIFICATE OF APPRECIATION', h-164, 'SansBold', 24, TEAL)
    text('This is to certify that', h-196, 'Sans', 12, GREY)
    bottom = paragraph(data['recipient'], h-211, w-130, 'SerifBold', 29, INK, 34)
    bottom = paragraph(data['affiliation'], bottom-10, w-150, 'Sans', 12, GREY, 16)
    text('delivered the online seminar', bottom-32, 'Sans', 12, GREY)
    bottom = paragraph(data['talk_title'], bottom-50, w-170, 'SerifBold', 20, TEAL, 26)
    if bottom-50 < 144:
        raise ValueError('Talk title is too long: adjust layout and render before delivery')
    text(human_date(data['event_date']), bottom-28, 'SansBold', 14, INK)
    text('Broadcast live to the Latin American scientific community.', bottom-50,
         'Sans', 11, GREY)

    # Blank signing space: no source signature is copied, drawn or embedded.
    c.setStrokeColor(GREY)
    c.setLineWidth(0.6)
    c.line(452, 99, w-76, 99)
    text(data['signatory'], 82, 'SansBold', 10.5, INK, x=(452+w-76)/2)
    text(data['signatory_role'], 66, 'Sans', 9.5, GREY, x=(452+w-76)/2)
    text('Issued on '+human_date(data['issued_date']), 80, 'Sans', 10, GREY,
         center=False, x=66)
    text('lafmat.com', 61, 'SansBold', 10, TEAL, center=False, x=66)
    c.linkURL('https://lafmat.com', (66, 59, 125, 73), relative=0)
    c.showPage()
    c.save()
    return target


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('data', type=Path)
    parser.add_argument('output', type=Path)
    args = parser.parse_args()
    make(json.loads(args.data.read_text()), args.output)
