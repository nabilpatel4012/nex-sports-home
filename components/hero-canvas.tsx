"use client"

import { useEffect, useRef } from "react"

type Player = { ax: number; ay: number; x: number; y: number; phase: number; team: 0 | 1 }

const ACCENT = "#d4f53c"
const CHALK = "rgba(238, 241, 234, 0.55)"
const CHALK_FAINT = "rgba(238, 241, 234, 0.16)"

/**
 * A living, top-down 5-a-side turf: players drift around their positions and the
 * ball is passed between them with a fading trail. Pure canvas, no images.
 * Pauses when off screen or the tab is hidden; draws one still frame for reduced motion.
 */
export function HeroCanvas() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)")
    let w = 0
    let h = 0
    let raf = 0
    let visible = true
    let last = performance.now()
    let t = 0

    // Positions are in pitch units (0..1 across, 0..1 down).
    const players: Player[] = [
      [0.12, 0.5, 0], [0.3, 0.25, 0], [0.3, 0.75, 0], [0.45, 0.5, 0],
      [0.88, 0.5, 1], [0.7, 0.28, 1], [0.7, 0.72, 1], [0.56, 0.42, 1],
    ].map(([ax, ay, team], i) => ({ ax, ay, x: ax, y: ay, phase: i * 1.7, team: team as 0 | 1 }))

    let from = 3
    let to = 1
    let passT = 0
    let passDur = 1.4
    const trail: { x: number; y: number }[] = []

    const pitch = () => {
      const pad = Math.min(w, h) * 0.06
      return { x: pad, y: pad, pw: w - pad * 2, ph: h - pad * 2 }
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const rect = canvas.getBoundingClientRect()
      w = rect.width
      h = rect.height
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      draw()
    }

    const nextPass = () => {
      from = to
      // Mostly pass to a teammate, sometimes lose it to the other side.
      const sameTeam = Math.random() < 0.75
      const pool = players
        .map((p, i) => ({ p, i }))
        .filter(({ p, i }) => i !== from && (sameTeam ? p.team === players[from].team : p.team !== players[from].team))
      to = pool[Math.floor(Math.random() * pool.length)].i
      passT = 0
      passDur = 0.9 + Math.random() * 0.9
    }

    const drawLines = () => {
      const { x, y, pw, ph } = pitch()
      ctx.lineWidth = 1.5
      ctx.strokeStyle = CHALK
      // Mowing stripes
      const stripes = 10
      for (let i = 0; i < stripes; i++) {
        if (i % 2) continue
        ctx.fillStyle = "rgba(238, 241, 234, 0.025)"
        ctx.fillRect(x + (pw / stripes) * i, y, pw / stripes, ph)
      }
      ctx.beginPath()
      ctx.roundRect(x, y, pw, ph, 10)
      ctx.moveTo(x + pw / 2, y)
      ctx.lineTo(x + pw / 2, y + ph)
      ctx.stroke()
      ctx.beginPath()
      ctx.arc(x + pw / 2, y + ph / 2, Math.min(pw, ph) * 0.16, 0, Math.PI * 2)
      ctx.stroke()
      // D boxes
      const bw = pw * 0.12
      const bh = ph * 0.44
      ctx.strokeRect(x, y + (ph - bh) / 2, bw, bh)
      ctx.strokeRect(x + pw - bw, y + (ph - bh) / 2, bw, bh)
      // Spots
      ctx.fillStyle = CHALK
      ctx.beginPath()
      ctx.arc(x + pw / 2, y + ph / 2, 3, 0, Math.PI * 2)
      ctx.fill()
      // Floodlight grid in the corners
      ctx.strokeStyle = CHALK_FAINT
      for (const [cx, cy] of [[x, y], [x + pw, y], [x, y + ph], [x + pw, y + ph]]) {
        ctx.beginPath()
        ctx.arc(cx, cy, Math.min(pw, ph) * 0.05, 0, Math.PI * 2)
        ctx.stroke()
      }
    }

    const toPx = (px: number, py: number) => {
      const { x, y, pw, ph } = pitch()
      return { x: x + px * pw, y: y + py * ph }
    }

    const ballPos = () => {
      const a = players[from]
      const b = players[to]
      const e = passT < 0.5 ? 2 * passT * passT : 1 - (-2 * passT + 2) ** 2 / 2
      // Curve the pass slightly for life.
      const mx = (a.x + b.x) / 2 + (b.y - a.y) * 0.18
      const my = (a.y + b.y) / 2 - (b.x - a.x) * 0.18
      const u = 1 - e
      return {
        x: u * u * a.x + 2 * u * e * mx + e * e * b.x,
        y: u * u * a.y + 2 * u * e * my + e * e * b.y,
      }
    }

    function draw() {
      ctx!.clearRect(0, 0, w, h)
      drawLines()

      // Trail
      for (let i = 0; i < trail.length; i++) {
        const p = toPx(trail[i].x, trail[i].y)
        ctx!.globalAlpha = (i / trail.length) * 0.5
        ctx!.fillStyle = ACCENT
        ctx!.beginPath()
        ctx!.arc(p.x, p.y, 1.5 + (i / trail.length) * 2.5, 0, Math.PI * 2)
        ctx!.fill()
      }
      ctx!.globalAlpha = 1

      // Players
      const r = Math.max(5, Math.min(w, h) * 0.018)
      for (const p of players) {
        const { x, y } = toPx(p.x, p.y)
        ctx!.beginPath()
        ctx!.arc(x, y, r, 0, Math.PI * 2)
        if (p.team === 0) {
          ctx!.fillStyle = "#eef1ea"
          ctx!.fill()
        } else {
          ctx!.lineWidth = 2
          ctx!.strokeStyle = "#eef1ea"
          ctx!.stroke()
        }
      }

      // Ball with glow
      const b = ballPos()
      const bp = toPx(b.x, b.y)
      const glow = ctx!.createRadialGradient(bp.x, bp.y, 0, bp.x, bp.y, r * 4)
      glow.addColorStop(0, "rgba(212, 245, 60, 0.35)")
      glow.addColorStop(1, "rgba(212, 245, 60, 0)")
      ctx!.fillStyle = glow
      ctx!.beginPath()
      ctx!.arc(bp.x, bp.y, r * 4, 0, Math.PI * 2)
      ctx!.fill()
      ctx!.fillStyle = ACCENT
      ctx!.beginPath()
      ctx!.arc(bp.x, bp.y, r * 0.75, 0, Math.PI * 2)
      ctx!.fill()
    }

    const step = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      t += dt
      for (const p of players) {
        p.x = p.ax + Math.sin(t * 0.6 + p.phase) * 0.035
        p.y = p.ay + Math.cos(t * 0.5 + p.phase * 1.3) * 0.05
      }
      passT += dt / passDur
      if (passT >= 1) {
        passT = 1
        nextPass()
      }
      const b = ballPos()
      trail.push(b)
      if (trail.length > 28) trail.shift()
      draw()
      raf = requestAnimationFrame(step)
    }

    const start = () => {
      cancelAnimationFrame(raf)
      if (motion.matches || !visible || document.hidden) {
        draw()
        return
      }
      last = performance.now()
      raf = requestAnimationFrame(step)
    }

    passT = 0.6
    resize()
    start()

    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      canvas.dataset.running = String(visible && !motion.matches)
      start()
    })
    io.observe(canvas)
    const onVis = () => start()
    document.addEventListener("visibilitychange", onVis)
    motion.addEventListener("change", start)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      document.removeEventListener("visibilitychange", onVis)
      motion.removeEventListener("change", start)
    }
  }, [])

  return <canvas ref={ref} aria-hidden="true" data-testid="hero-canvas" className="block h-full w-full" />
}
