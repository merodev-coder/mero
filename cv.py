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
 p=Paragraph(s,ParagraphStyle('body',fontName='Times-Roman',fontSize=11.5,leading=16,leftIndent=15 if bullet else 0,bulletFontName='Times-Roman'),bulletText='•' if bullet else None)
 y-=p.wrap(503,800)[1]
 p.drawOn(c,46,y+10)
 y-=5
def project(name,title,stack,*items):
 global y
 y-=8
 c.setFont('Times-Roman',10)
 c.drawRightString(549,y,'View on GitHub')
 c.linkURL(git+'/'+name,(475,y-3,549,y+11))
 line(name+'  |  '+title,12,'Bold')
 line(stack,11,'Italic')
 for s in items:paragraph(s)
line('Ammar Altanany',25,'Bold',True)
line('Full-Stack Developer  |  Backend Focus',13,'Italic',True)
line('Cairo, Egypt     |     '+email+'     |     github.com/merodev-coder',11,'Roman',True)
c.linkURL('mailto:'+email,(162,y+12,302,y+28))
c.linkURL(git,(308,y+12,510,y+28))
section('PROFILE')
paragraph('Full-stack developer with 1.5 years of experience building TypeScript applications. I focus on backend systems that handle background work, persist application state and recover from interruptions.',False)
section('SELECTED PROJECTS')
project('NULLSHIFT','Background job engine','TypeScript, Node.js, Redis, PostgreSQL',
'Built an HTTP API that returns a job ID immediately so clients can track long-running work independently of the request.',
'Implemented a Redis scheduler with worker leases and retries for at-least-once delivery. Stored job history in PostgreSQL.',
'In a local benchmark, the default SDK accepted 1,129 submissions per second, up 71% from 661 in v2.0. Compared medians across three runs of 300 echo requests with ten concurrent clients.')
project('Glitch','Visual Discord bot builder','TypeScript, Node.js, React, React Flow, discord.js, Redis',
'Built a visual editor that lets server owners connect slash commands, conditions and actions without writing bot code.',
'Used the same workflow engine for local previews and live Discord events so users can test branches with sample inputs before sending messages.',
'Added Redis persistence for member XP, points and server settings so progress survives bot restarts.')
project('PIXEL','Local-first Windows assistant (preview)','TypeScript, Fastify, SQLite, Drizzle ORM, Electron, Whisper.cpp',
'Integrated local English speech recognition and typed commands for file operations within user-approved folders.',
'Persisted task history in SQLite and marked interrupted tasks as failed on restart so users can distinguish incomplete work from completed actions.',
'Restricted Git inspection to five read-only commands and added single-step undo for supported file edits within a session.')
section('TECHNICAL SKILLS')
line('Backend:  TypeScript, Node.js, Fastify, HTTP APIs, background jobs, event handling')
line('Data:  PostgreSQL, Redis, SQLite, Drizzle ORM')
line('Interfaces and tooling:  React, Electron, Git, GitHub Actions, Vitest')
print(y)
c.save()

