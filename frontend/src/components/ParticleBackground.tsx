const ParticleBackground = () => {
  const particles = Array.from({ length: 6 }, (_, i) => ({
    id: i,
    size: 200 + Math.random() * 300,
    x: Math.random() * 100,
    y: Math.random() * 100,
    delay: i * 1.5,
    hue: 240 + Math.random() * 40,
  }));

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full animate-drift"
          style={{
            width: p.size,
            height: p.size,
            left: `${p.x}%`,
            top: `${p.y}%`,
            background: `radial-gradient(circle, hsla(${p.hue}, 70%, 50%, 0.08) 0%, transparent 70%)`,
            animationDelay: `${p.delay}s`,
            animationDuration: `${10 + p.id * 2}s`,
            filter: `blur(${40 + p.id * 10}px)`,
          }}
        />
      ))}
    </div>
  );
};

export default ParticleBackground;
