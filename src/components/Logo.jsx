const Logo = ({ size = 'md', animated = true }) => {
  const sizes = {
    sm: 'w-8 h-8 text-xl',
    md: 'w-12 h-12 text-2xl',
    lg: 'w-16 h-16 text-3xl',
    xl: 'w-20 h-20 text-4xl'
  };

  return (
    <div className={`${sizes[size]} bg-gradient-to-br from-blue-600 via-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg ${animated ? 'animate-float' : ''} relative overflow-hidden`}>
      <div className="absolute inset-0 bg-white/20 animate-pulse-slow"></div>
      <span className="relative z-10 font-bold text-white">🚗</span>
    </div>
  );
};

export default Logo;
