'use client'

import { useEffect, useRef } from 'react'

// Minimal, GPU-friendly seasonal snowfall overlay: sparse delicate flakes,
// 1x backing resolution, and batched path fills for zero scroll/FPS impact.
export default function Snowfall() {
  const canvasRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d', { alpha: true })
    if (!ctx) return

    let width = 0
    let height = 0
    let rafId = 0
    let flakes = []

    const createFlake = (randomY = false) => ({
      x: Math.random() * width,
      y: randomY ? Math.random() * height : -6,
      r: 0.9 + Math.random() * 1.4,
      vy: 0.35 + Math.random() * 0.55,
      vx: (Math.random() - 0.5) * 0.2,
      phase: Math.random() * Math.PI * 2,
      sway: 0.15 + Math.random() * 0.3,
      gold: Math.random() < 0.25,
    })

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width
      canvas.height = height

      const targetCount = width < 640 ? 18 : 30
      if (flakes.length === 0) {
        flakes = Array.from({ length: targetCount }, () => createFlake(true))
      } else if (flakes.length < targetCount) {
        while (flakes.length < targetCount) flakes.push(createFlake(true))
      } else if (flakes.length > targetCount) {
        flakes.length = targetCount
      }
    }

    resize()
    window.addEventListener('resize', resize, { passive: true })

    let time = 0
    let last = 0
    const draw = (now) => {
      rafId = requestAnimationFrame(draw)
      if (document.hidden || now - last < 32) return // ~30fps cap for effortless performance
      last = now
      time += 0.02

      ctx.clearRect(0, 0, width, height)

      // Batch ivory flakes in a single draw call
      ctx.beginPath()
      ctx.fillStyle = 'rgba(248, 244, 234, 0.55)'
      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i]
        f.y += f.vy
        f.x += f.vx + Math.sin(time + f.phase) * f.sway
        if (f.y > height + 6) {
          f.y = -6
          f.x = Math.random() * width
        }
        if (f.x > width + 6) f.x = -6
        else if (f.x < -6) f.x = width + 6

        if (!f.gold) {
          ctx.moveTo(f.x + f.r, f.y)
          ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2)
        }
      }
      ctx.fill()

      // Batch champagne-gold flakes in a single draw call
      ctx.beginPath()
      ctx.fillStyle = 'rgba(242, 223, 155, 0.5)'
      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i]
        if (f.gold) {
          ctx.moveTo(f.x + f.r, f.y)
          ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2)
        }
      }
      ctx.fill()
    }

    rafId = requestAnimationFrame(draw)
    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[35]"
    />
  )
}
