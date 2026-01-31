function Chart({ data, type = 'bar', height = 200 }) {
    const maxValue = Math.max(...data.map(d => d.value))

    if (type === 'bar') {
        return (
            <div className="flex items-end justify-between gap-2" style={{ height }}>
                {data.map((item, index) => (
                    <div key={index} className="flex-1 flex flex-col items-center gap-2">
                        <div
                            className="w-full rounded-t-lg bg-gradient-to-t from-purple-500 to-blue-500 transition-all duration-500 hover:opacity-80"
                            style={{
                                height: `${(item.value / maxValue) * 100}%`,
                                minHeight: item.value > 0 ? '8px' : '0'
                            }}
                        />
                        <span className="text-xs text-gray-400 truncate max-w-full">{item.label}</span>
                    </div>
                ))}
            </div>
        )
    }

    if (type === 'line') {
        const points = data.map((d, i) => ({
            x: (i / (data.length - 1)) * 100,
            y: 100 - (d.value / maxValue) * 100
        }))
        const pathD = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ')
        const areaD = `${pathD} L 100 100 L 0 100 Z`

        return (
            <div style={{ height }}>
                <svg viewBox="0 0 100 100" className="w-full h-full" preserveAspectRatio="none">
                    <defs>
                        <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#8b5cf6" />
                            <stop offset="100%" stopColor="#3b82f6" />
                        </linearGradient>
                        <linearGradient id="areaGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                            <stop offset="0%" stopColor="rgba(139, 92, 246, 0.3)" />
                            <stop offset="100%" stopColor="rgba(139, 92, 246, 0)" />
                        </linearGradient>
                    </defs>
                    <path d={areaD} fill="url(#areaGradient)" />
                    <path d={pathD} fill="none" stroke="url(#lineGradient)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
                    {points.map((p, i) => (
                        <circle key={i} cx={p.x} cy={p.y} r="3" fill="#8b5cf6" className="hover:r-4 transition-all" />
                    ))}
                </svg>
                <div className="flex justify-between mt-2">
                    {data.map((item, i) => (
                        <span key={i} className="text-xs text-gray-400">{item.label}</span>
                    ))}
                </div>
            </div>
        )
    }

    return null
}

export default Chart
