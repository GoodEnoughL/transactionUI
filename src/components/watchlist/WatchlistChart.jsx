import React, { useState, useEffect, useRef } from 'react'
import { Crosshair, Pencil, Type, LayoutGrid } from 'lucide-react'

const WatchlistChart = ({ selectedStock = 'SPX' }) => {
  const [activeInterval, setActiveInterval] = useState('6M')
  const canvasRef = useRef(null)
  const containerRef = useRef(null)

  const [containerSize, setContainerSize] = useState({ width: 0, height: 0 })
  const intervals = ['1D', '5D', '1W', '1M', '3M', '6M', 'YTD', '1Y', '5Y', 'ALL']

  // Resize observer to redraw canvas on container resize
  useEffect(() => {
    const container = containerRef.current
    if (!container) return
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        setContainerSize({ width: entry.contentRect.width, height: entry.contentRect.height })
      }
    })
    observer.observe(container)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    const container = containerRef.current
    if (!canvas || !container) return
    const ctx = canvas.getContext('2d')
    const dpr = window.devicePixelRatio || 1

    const rect = container.getBoundingClientRect()
    canvas.width = rect.width * dpr
    canvas.height = rect.height * dpr
    ctx.scale(dpr, dpr)
    const w = rect.width
    const h = rect.height

    ctx.clearRect(0, 0, w, h)

    // Draw grid lines
    ctx.strokeStyle = 'rgba(255,255,255,0.03)'
    ctx.lineWidth = 1
    for (let i = 0; i < 8; i++) {
      const y = (h / 8) * i
      ctx.beginPath()
      ctx.moveTo(0, y)
      ctx.lineTo(w, y)
      ctx.stroke()
    }
    for (let i = 0; i < 12; i++) {
      const x = (w / 12) * i
      ctx.beginPath()
      ctx.moveTo(x, 0)
      ctx.lineTo(x, h)
      ctx.stroke()
    }

    // Generate price data with seed from stock name
    const seed = selectedStock.split('').reduce((a, c) => a + c.charCodeAt(0), 0)
    const points = 200
    const data = []
    let price = 5900 + (seed % 300)
    let seededRandom = seed
    for (let i = 0; i < points; i++) {
      seededRandom = (seededRandom * 16807 + 0) % 2147483647
      const r = seededRandom / 2147483647
      price += (r - 0.48) * 30
      price = Math.max(5550, Math.min(6200, price))
      data.push(price)
    }

    const isDown = data[data.length - 1] < data[0]
    const lineColor = isDown ? '#dc2626' : '#10b981'
    const fillStart = isDown ? 'rgba(220, 38, 38, 0.25)' : 'rgba(16, 185, 129, 0.20)'
    const fillMid = isDown ? 'rgba(220, 38, 38, 0.08)' : 'rgba(16, 185, 129, 0.06)'
    const labelBg = isDown ? 'rgba(220, 38, 38, 0.2)' : 'rgba(16, 185, 129, 0.2)'
    const labelColor = isDown ? '#fca5a5' : '#6ee7b7'

    const minPrice = Math.min(...data) - 50
    const maxPrice = Math.max(...data) + 50
    const getX = (i) => (i / (points - 1)) * w
    const getY = (p) => h - ((p - minPrice) / (maxPrice - minPrice)) * h

    // Area fill
    const gradient = ctx.createLinearGradient(0, 0, 0, h)
    gradient.addColorStop(0, fillStart)
    gradient.addColorStop(0.5, fillMid)
    gradient.addColorStop(1, 'rgba(0,0,0,0)')

    ctx.beginPath()
    ctx.moveTo(getX(0), getY(data[0]))
    for (let i = 1; i < points; i++) {
      ctx.lineTo(getX(i), getY(data[i]))
    }
    ctx.lineTo(getX(points - 1), h)
    ctx.lineTo(getX(0), h)
    ctx.closePath()
    ctx.fillStyle = gradient
    ctx.fill()

    // Line
    ctx.beginPath()
    ctx.moveTo(getX(0), getY(data[0]))
    for (let i = 1; i < points; i++) {
      ctx.lineTo(getX(i), getY(data[i]))
    }
    ctx.strokeStyle = lineColor
    ctx.lineWidth = 1.5
    ctx.stroke()

    // Y-axis labels
    ctx.fillStyle = 'rgba(148,163,184,0.5)'
    ctx.font = '10px Inter, sans-serif'
    ctx.textAlign = 'right'
    const range = maxPrice - minPrice
    for (let i = 0; i <= 8; i++) {
      const val = minPrice + (range / 8) * i
      const y = getY(val)
      if (y > 10 && y < h - 10) {
        ctx.fillText(val.toFixed(2), w - 8, y + 3)
      }
    }

    // Crosshair at last price
    const lastPrice = data[data.length - 1]
    const lastY = getY(lastPrice)
    const lastX = getX(points - 1)

    ctx.setLineDash([4, 4])
    ctx.strokeStyle = 'rgba(148,163,184,0.15)'
    ctx.lineWidth = 0.5
    ctx.beginPath()
    ctx.moveTo(0, lastY)
    ctx.lineTo(w, lastY)
    ctx.stroke()
    ctx.beginPath()
    ctx.moveTo(lastX, 0)
    ctx.lineTo(lastX, h)
    ctx.stroke()
    ctx.setLineDash([])

    // Price label badge
    ctx.fillStyle = 'rgba(148,163,184,0.15)'
    const badgeW = 60
    const badgeH = 20
    const badgeX = lastX - badgeW / 2
    const badgeY = lastY - badgeH / 2
    ctx.beginPath()
    ctx.roundRect(badgeX, badgeY, badgeW, badgeH, 4)
    ctx.fill()
    ctx.fillStyle = '#e2e8f0'
    ctx.font = '10px Inter, sans-serif'
    ctx.textAlign = 'center'
    ctx.fillText(lastPrice.toFixed(2), lastX, lastY + 3.5)

    // Stock label at bottom right
    const spxBadgeW = 100
    const spxBadgeH = 22
    const spxX = w - 80
    const spxY = h - 50
    ctx.fillStyle = labelBg
    ctx.beginPath()
    ctx.roundRect(spxX - spxBadgeW / 2, spxY - spxBadgeH / 2, spxBadgeW, spxBadgeH, 4)
    ctx.fill()
    ctx.fillStyle = labelColor
    ctx.font = '10px Inter, sans-serif'
    ctx.textAlign = 'center'
    ctx.fillText(`${selectedStock}  ${lastPrice.toFixed(2)}`, spxX, spxY + 3.5)

  }, [activeInterval, selectedStock, containerSize])

  const months = ['Dec', '2025', 'Feb', 'Mar', 'Apr']

  return (
    <div ref={containerRef} className="flex-1 relative min-h-[400px]">
      {/* Chart tools sidebar */}
      <div className="absolute left-4 top-1/2 -translate-y-1/2 z-10 flex flex-col gap-1.5">
        {[Crosshair, Pencil, Type, LayoutGrid].map((Icon, i) => (
          <button
            key={i}
            className="w-8 h-8 rounded-lg bg-white/5 border border-white/5 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
          >
            <Icon className="w-4 h-4" strokeWidth={1.5} />
          </button>
        ))}
      </div>

      {/* Canvas chart */}
      <canvas
        ref={canvasRef}
        className="w-full h-full"
        style={{ display: 'block' }}
      />

      {/* Time interval selector */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex items-center gap-1 bg-[#050A14]/80 backdrop-blur-sm rounded-full px-2 py-1 border border-white/5">
        {intervals.map((interval) => (
          <button
            key={interval}
            onClick={() => setActiveInterval(interval)}
            className={`px-2.5 py-1 rounded-full text-[10px] font-medium transition-colors ${
              activeInterval === interval
                ? 'bg-white/10 text-white'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            {interval}
          </button>
        ))}
      </div>

      {/* Month labels at bottom */}
      <div className="absolute bottom-2 left-0 right-0 flex justify-around px-16">
        {months.map((month, i) => (
          <span key={i} className="text-[10px] text-slate-600">{month}</span>
        ))}
      </div>
    </div>
  )
}

export default WatchlistChart
