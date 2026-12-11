"""Builds public/documents/resume.pdf from src/data/resume.json (ATS-friendly, single column)."""
import json, os
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.lib import colors
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, HRFlowable, ListFlowable, ListItem
from xml.sax.saxutils import escape as e

root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
d = json.load(open(os.path.join(root, 'src/data/resume.json'), encoding='utf-8'))
NAVY = colors.HexColor('#0E1B33')

body = ParagraphStyle('b', fontName='Helvetica', fontSize=10, leading=14)
small = ParagraphStyle('s', parent=body, fontSize=9, textColor=colors.HexColor('#555B66'))
h1 = ParagraphStyle('h1', fontName='Helvetica-Bold', fontSize=20, leading=24, textColor=NAVY)
h2 = ParagraphStyle('h2', fontName='Helvetica-Bold', fontSize=11, leading=14, textColor=NAVY, spaceBefore=10)
bold = ParagraphStyle('bold', parent=body, fontName='Helvetica-Bold')

def section(title):
    return [Paragraph(title.upper(), h2), HRFlowable(width='100%', thickness=0.6, color=NAVY, spaceAfter=4)]

def bullets(items):
    return ListFlowable([ListItem(Paragraph(e(i), body), leftIndent=12) for i in items], bulletType='bullet', start='•', leftIndent=12)

s = []
s.append(Paragraph(e(d['name']), h1))
s.append(Paragraph(e(d['title']), small))
contact = [d['location'], d['email']] + [l for l in d.get('links', [])]
s.append(Paragraph(e(' | '.join(contact)), body))

s += section('Professional Summary') + [Paragraph(e(d['summary']), body)]

s += section('Education')
for x in d['education']:
    s.append(Paragraph(e(x['degree']), bold))
    s.append(Paragraph(e(f"{x['institution']}, {x['year']}"), body))

s += section('Employment')
for x in d['employment']:
    s.append(Paragraph(e(f"{x['role']}, {x['organisation']}"), bold))
    s.append(Paragraph(e(x['period']), small))
    s.append(bullets(x['bullets']))

s += section('Independent Research and Projects')
for x in d['projects']:
    s.append(Paragraph(e(f"{x['title']} ({x['period']})"), bold))
    s.append(Paragraph(e(x['note']), small))
    s.append(bullets(x['bullets']))
    s.append(Spacer(1, 4))

s += section('Technical and Research Skills')
for g in d['skills']:
    s.append(Paragraph(f"<b>{e(g['group'])}:</b> {e(g['items'])}", body))

s += section('Policy and Governance Knowledge')
s.append(Paragraph(e(d['knowledgeNote']), small))
s.append(Paragraph(e('; '.join(d['knowledge'])) + '.', body))

if d.get('certifications'):
    s += section('Courses and Certifications')
    s.append(bullets(d['certifications']))

out = os.path.join(root, 'public/documents/resume.pdf')
os.makedirs(os.path.dirname(out), exist_ok=True)
SimpleDocTemplate(out, pagesize=A4, leftMargin=18*mm, rightMargin=18*mm, topMargin=16*mm, bottomMargin=16*mm,
                  title=f"{d['name']} - Resume", author=d['name']).build(s)
print('wrote', out)
