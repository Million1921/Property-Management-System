function Card({ children, className = '', hover = true, gradient = false }) {
    return (
        <div className={`
      rounded-2xl p-6 
      ${gradient
                ? 'bg-gradient-to-br from-purple-500/10 to-blue-500/10 border border-purple-500/20'
                : 'bg-white/5 border border-white/10'
            }
      ${hover ? 'hover:bg-white/[0.07] hover:border-white/20 transition-all duration-300' : ''}
      ${className}
    `}>
            {children}
        </div>
    )
}

export default Card
