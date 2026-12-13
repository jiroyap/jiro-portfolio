// Run with: node generate-cards.mjs
// Generates card-front.png and card-back.png in the public folder

import { createCanvas } from 'canvas'
import { writeFileSync } from 'fs'

function makeFront() {
  const W = 630, H = 1008
  const canvas = createCanvas(W, H)
  const ctx = canvas.getContext('2d')

  // Background gradient
  const bg = ctx.createLinearGradient(0, 0, W, H)
  bg.addColorStop(0, '#6B0F1A')
  bg.addColorStop(1, '#3d0810')
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, W, H)

  // Top red bar
  ctx.fillStyle = '#C41E3A'
  ctx.fillRect(0, 0, W, 10)

  // University name
  ctx.fillStyle = 'rgba(245,240,235,0.45)'
  ctx.font = '500 22px Inter, sans-serif'
  ctx.letterSpacing = '4px'
  ctx.textAlign = 'center'
  ctx.fillText('ADAMSON UNIVERSITY', W / 2, 68)

  // Divider
  ctx.strokeStyle = 'rgba(245,240,235,0.1)'
  ctx.lineWidth = 1
  ctx.beginPath(); ctx.moveTo(40, 84); ctx.lineTo(W - 40, 84); ctx.stroke()

  // Photo circle placeholder
  ctx.strokeStyle = 'rgba(245,240,235,0.15)'
  ctx.lineWidth = 1.5
  ctx.beginPath(); ctx.arc(W / 2, 300, 110, 0, Math.PI * 2); ctx.stroke()
  ctx.fillStyle = 'rgba(245,240,235,0.06)'
  ctx.beginPath(); ctx.arc(W / 2, 300, 110, 0, Math.PI * 2); ctx.fill()
  ctx.fillStyle = 'rgba(245,240,235,0.2)'
  ctx.font = '400 14px Inter, sans-serif'
  ctx.fillText('PHOTO', W / 2, 306)

  // Name
  ctx.fillStyle = '#F5F0EB'
  ctx.font = '400 52px Georgia, serif'
  ctx.fillText('Jiro Yap', W / 2, 495)

  // Title
  ctx.fillStyle = 'rgba(245,240,235,0.5)'
  ctx.font = '500 18px Inter, sans-serif'
  ctx.fillText('BS COMPUTER SCIENCE', W / 2, 535)

  // Red line
  ctx.strokeStyle = 'rgba(196,30,58,0.6)'
  ctx.lineWidth = 1
  ctx.beginPath(); ctx.moveTo(W/2 - 80, 558); ctx.lineTo(W/2 + 80, 558); ctx.stroke()

  // Details
  ctx.fillStyle = 'rgba(245,240,235,0.35)'
  ctx.font = '400 15px Inter, sans-serif'
  ctx.fillText('FOURTH YEAR STUDENT', W / 2, 590)
  ctx.fillText('mjjiroyap@gmail.com', W / 2, 615)

  // ID barcode area
  ctx.strokeStyle = 'rgba(245,240,235,0.1)'
  ctx.fillStyle = 'rgba(245,240,235,0.04)'
  roundRect(ctx, W/2 - 110, 860, 220, 60, 6)
  ctx.fill(); ctx.stroke()
  ctx.fillStyle = 'rgba(245,240,235,0.2)'
  ctx.font = '400 11px Inter, sans-serif'
  ctx.fillText('STUDENT ID CARD', W / 2, 896)

  // Corner badge
  ctx.strokeStyle = 'rgba(196,30,58,0.3)'
  ctx.fillStyle = 'rgba(196,30,58,0.15)'
  ctx.beginPath(); ctx.arc(W - 55, H - 55, 32, 0, Math.PI * 2); ctx.fill(); ctx.stroke()
  ctx.fillStyle = 'rgba(196,30,58,0.6)'
  ctx.font = '500 16px Georgia, serif'
  ctx.fillText('AU', W - 55, H - 48)

  return canvas.toBuffer('image/png')
}

function makeBack() {
  const W = 630, H = 1008
  const canvas = createCanvas(W, H)
  const ctx = canvas.getContext('2d')

  const bg = ctx.createLinearGradient(0, 0, W, H)
  bg.addColorStop(0, '#2a0a0a')
  bg.addColorStop(1, '#1a0005')
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, W, H)

  // Magnetic stripe
  ctx.fillStyle = '#111'
  ctx.fillRect(0, 100, W, 80)

  // Signature strip
  ctx.fillStyle = 'rgba(245,240,235,0.07)'
  ctx.strokeStyle = 'rgba(245,240,235,0.1)'
  roundRect(ctx, 40, 220, 400, 60, 4)
  ctx.fill(); ctx.stroke()
  ctx.fillStyle = 'rgba(245,240,235,0.25)'
  ctx.font = 'italic 24px Georgia, serif'
  ctx.textAlign = 'left'
  ctx.fillText('Jiro Yap', 60, 258)

  // CVV box
  ctx.fillStyle = 'rgba(245,240,235,0.06)'
  ctx.strokeStyle = 'rgba(245,240,235,0.1)'
  roundRect(ctx, 480, 220, 100, 60, 4)
  ctx.fill(); ctx.stroke()
  ctx.fillStyle = 'rgba(245,240,235,0.3)'
  ctx.font = '400 11px Inter, sans-serif'
  ctx.textAlign = 'center'
  ctx.fillText('CVV', 530, 242)
  ctx.font = '400 18px Inter, sans-serif'
  ctx.fillText('●●●', 530, 265)

  // Divider
  ctx.strokeStyle = 'rgba(245,240,235,0.06)'
  ctx.lineWidth = 1
  ctx.beginPath(); ctx.moveTo(40, 320); ctx.lineTo(W - 40, 320); ctx.stroke()

  // Info rows
  const rows = [
    ['ISSUED TO', 'Jiro Yap'],
    ['PROGRAM', 'BS Computer Science'],
    ['INSTITUTION', 'Adamson University'],
    ['LOCATION', 'Imus, Cavite, Philippines'],
  ]
  rows.forEach(([label, value], i) => {
    const y = 380 + i * 72
    ctx.fillStyle = 'rgba(245,240,235,0.25)'
    ctx.font = '500 11px Inter, sans-serif'
    ctx.textAlign = 'left'
    ctx.fillText(label, 40, y)
    ctx.fillStyle = 'rgba(245,240,235,0.6)'
    ctx.font = '400 20px Georgia, serif'
    ctx.fillText(value, 40, y + 28)
  })

  // Bottom bar
  ctx.fillStyle = 'rgba(107,15,26,0.6)'
  ctx.fillRect(0, H - 70, W, 70)
  ctx.fillStyle = 'rgba(245,240,235,0.3)'
  ctx.font = '500 11px Inter, sans-serif'
  ctx.textAlign = 'center'
  ctx.fillText('STUDENT IDENTIFICATION CARD', W / 2, H - 32)

  return canvas.toBuffer('image/png')
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.lineTo(x + w - r, y)
  ctx.quadraticCurveTo(x + w, y, x + w, y + r)
  ctx.lineTo(x + w, y + h - r)
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h)
  ctx.lineTo(x + r, y + h)
  ctx.quadraticCurveTo(x, y + h, x, y + h - r)
  ctx.lineTo(x, y + r)
  ctx.quadraticCurveTo(x, y, x + r, y)
  ctx.closePath()
}

try {
  writeFileSync('./public/card-front.png', makeFront())
  writeFileSync('./public/card-back.png', makeBack())
  console.log('✓ card-front.png and card-back.png written to public/')
} catch (e) {
  console.error('Could not generate images (canvas package may not be installed):', e.message)
  console.log('→ Skipping card generation — place your own card-front.png and card-back.png in public/')
}
