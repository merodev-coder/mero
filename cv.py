from reportlab.pdfgen.canvas import Canvas
from reportlab.lib.pagesizes import A4
from reportlab.platypus import Paragraph
from reportlab.lib.styles import ParagraphStyle
c=Canvas('public/Ammar-Altanany-CV.pdf',pagesize=A4)
c.setTitle('Ammar Altanany | Full-Stack Developer')
y=785
git='https://github.com/merodev-coder'
email='merodev2099@gmail.com'
def line(s,size=11,font='Roman',center=False,url=None):
 global y
 c.setFont('Times-'+font,size)
 w=c.stringWidth(s,'Times-'+font,size)
 x=(595-w)/2 if center else 46
 c.drawString(x,y,s)
 if url:c.linkURL(url,(x,y-3,x+w,y+size))
 y-=size+5
def section(s):
 global y
 y-=10
 line(s,12,'Bold')
 c.setLineWidth(.6)
 c.line(46,y+13,549,y+13)
 y-=8
def paragraph(s,bullet=True):
 global y
 p=Paragraph(s,ParagraphStyle('body',fontName='Times-Roman',fontSize=11,leading=14,leftIndent=15 if bullet else 0,bulletFontName='Times-Roman'),bulletText='•' if bullet else None)
 y-=p.wrap(503,800)[1]
 p.drawOn(c,46,y+10)
 y-=4
def project(name,title,stack,*items):
 global y
 y-=8
 c.setFont('Times-Roman',10)
 c.drawRightString(549,y,'View on GitHub')
 c.linkURL(git+'/'+name,(475,y-3,549,y+11))
 c.setFont('Times-Bold',12)
 c.drawString(46,y,name)
 c.setFont('Times-Italic',12)
 c.drawString(46+c.stringWidth(name,'Times-Bold',12),y,'  —  '+title)
 if name!='NULLSHIFT':
  c.setFont('Times-Roman',10)
  c.drawRightString(467,y,'Live site')
  c.linkURL('https://'+name.lower()+'.merodev1310.workers.dev',(427,y-3,469,y+11))
 y-=16
 line(stack,11,'Italic')
 for s in items:paragraph(s)
line('Ammar Altanany',25,'Bold',True)
line('Full-Stack Developer  |  Backend Focus',13,'Italic',True)
line('Cairo, Egypt     |     '+email+'     |     github.com/merodev-coder',11,'Roman',True)
c.linkURL('mailto:'+email,(162,y+12,302,y+28))
c.linkURL(git,(308,y+12,510,y+28))
section('WORK EXPERIENCE')
c.setFont('Times-Roman',11)
c.drawRightString(549,y,'1.5 years')
line('Independent Full-Stack Developer',13,'Bold')
project('NULLSHIFT','Background job engine','TypeScript, Node.js, Redis, PostgreSQL',
'Built an HTTP API that returns a job ID immediately so clients can track long-running work independently of the request.',
'Implemented a Redis scheduler with worker leases and retries for at-least-once delivery. Stored job history in PostgreSQL.',
'Measured a <b>71% increase in submission throughput</b> from v2.0 to v2.1, from 661 to 1,129 jobs per second, across three local runs with ten concurrent clients.',
'Benchmarked tail latency on 300 echo requests per run. Median p99 latency fell from 115.23 ms to 16.24 ms with the default SDK.')
project('Glitch','Visual Discord bot builder','TypeScript, Node.js, React, React Flow, discord.js, Redis',
'Built a visual editor that lets server owners connect slash commands, conditions and actions without writing bot code.',
'Used the same workflow engine for local previews and live Discord events so users can test branches with sample inputs before sending messages.',
'Implemented conditional branches and input validation for slash commands with up to ten text inputs, limiting each execution path to one reply.',
'Added Redis persistence for member XP, points and server settings so progress survives bot restarts.')
project('PIXEL','Local-first Windows assistant (preview)','TypeScript, Fastify, SQLite, Drizzle ORM, Electron, Whisper.cpp',
'Integrated local English speech recognition and typed commands for file operations within user-approved folders.',
'Persisted task history in SQLite and marked interrupted tasks as failed on restart so users can distinguish incomplete work from completed actions.',
'Connected the assistant to VS Code through an editor extension that cancels pending edits when the active tab changes.',
'Restricted Git inspection to five read-only commands and added single-step undo for supported file edits within a session.')
section('TECHNICAL SKILLS')
paragraph('<b>Languages and frameworks:</b> TypeScript, Node.js, Fastify, React, Electron',False)
paragraph('<b>Databases and storage:</b> PostgreSQL, Redis, SQLite, Drizzle ORM',False)
paragraph('<b>Tools and testing:</b> Git, GitHub Actions, Vitest, Node.js test runner',False)
print(y)
c.save()
