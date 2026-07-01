import { useEffect, useRef } from 'react';

export function Hero3D() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const onMouseMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 20;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * -20;
      el.style.setProperty('--rx', `${y}deg`);
      el.style.setProperty('--ry', `${x}deg`);
    };
    window.addEventListener('mousemove', onMouseMove);
    return () => window.removeEventListener('mousemove', onMouseMove);
  }, []);

  return (
    <div
      className="w-full h-screen relative overflow-hidden"
      style={{ background: 'linear-gradient(160deg, #0f0600 0%, #1e0d04 35%, #2d1608 65%, #1a0a02 100%)' }}
    >
      <style>{`
        @keyframes floatCup {
          0%, 100% { transform: translateY(0px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg)); }
          50% { transform: translateY(-18px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg)); }
        }
        @keyframes steamRise1 {
          0% { transform: translateY(0) translateX(0) scaleX(1); opacity: 0.7; }
          50% { transform: translateY(-60px) translateX(8px) scaleX(1.4); opacity: 0.4; }
          100% { transform: translateY(-120px) translateX(-4px) scaleX(0.8); opacity: 0; }
        }
        @keyframes steamRise2 {
          0% { transform: translateY(0) translateX(0) scaleX(1); opacity: 0.6; }
          50% { transform: translateY(-50px) translateX(-10px) scaleX(1.3); opacity: 0.3; }
          100% { transform: translateY(-110px) translateX(6px) scaleX(0.7); opacity: 0; }
        }
        @keyframes steamRise3 {
          0% { transform: translateY(0) translateX(0) scaleX(1); opacity: 0.5; }
          50% { transform: translateY(-70px) translateX(5px) scaleX(1.2); opacity: 0.25; }
          100% { transform: translateY(-130px) translateX(-8px) scaleX(0.6); opacity: 0; }
        }
        @keyframes beanOrbit {
          from { transform: rotate3d(0.3, 1, 0.2, 0deg); }
          to { transform: rotate3d(0.3, 1, 0.2, 360deg); }
        }
        @keyframes beanOrbit2 {
          from { transform: rotate3d(0.6, 0.3, 0.8, 0deg); }
          to { transform: rotate3d(0.6, 0.3, 0.8, -360deg); }
        }
        @keyframes glowPulse {
          0%, 100% { opacity: 0.35; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(1.08); }
        }
        @keyframes scrollDrop {
          0%, 100% { opacity: 0.3; transform: translateY(0); }
          50% { opacity: 0.9; transform: translateY(12px); }
        }
        @keyframes shimmer {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
      `}</style>

      {/* Deep glow background */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse 70% 60% at 50% 50%, rgba(212,117,41,0.18) 0%, rgba(180,80,20,0.08) 40%, transparent 70%)',
        animation: 'glowPulse 4s ease-in-out infinite',
      }} />

      {/* Orbiting coffee beans ring 1 */}
      <div style={{
        position: 'absolute', top: '50%', left: '50%',
        width: 520, height: 520,
        marginTop: -260, marginLeft: -260,
        transformStyle: 'preserve-3d',
        animation: 'beanOrbit 18s linear infinite',
      }}>
        {Array.from({ length: 12 }).map((_, i) => {
          const angle = (i / 12) * 360;
          const r = 230 + (i % 3) * 25;
          const x = r * Math.cos((angle * Math.PI) / 180);
          const y = r * 0.35 * Math.sin((angle * Math.PI) / 180);
          return (
            <div key={i} style={{
              position: 'absolute',
              width: 8 + (i % 4) * 3,
              height: 8 + (i % 4) * 3,
              borderRadius: '50%',
              background: `rgba(${100 + i * 8}, ${50 + i * 3}, 12, ${0.5 + (i % 3) * 0.15})`,
              top: '50%', left: '50%',
              transform: `translate(${x - 4}px, ${y - 4}px)`,
              boxShadow: '0 0 4px rgba(212,117,41,0.3)',
            }} />
          );
        })}
      </div>

      {/* Orbiting coffee beans ring 2 */}
      <div style={{
        position: 'absolute', top: '50%', left: '50%',
        width: 380, height: 380,
        marginTop: -190, marginLeft: -190,
        transformStyle: 'preserve-3d',
        animation: 'beanOrbit2 12s linear infinite',
      }}>
        {Array.from({ length: 8 }).map((_, i) => {
          const angle = (i / 8) * 360;
          const r = 170;
          const x = r * Math.cos((angle * Math.PI) / 180);
          const y = r * 0.3 * Math.sin((angle * Math.PI) / 180);
          return (
            <div key={i} style={{
              position: 'absolute',
              width: 6 + (i % 3) * 2,
              height: 6 + (i % 3) * 2,
              borderRadius: '50%',
              background: `rgba(${80 + i * 15}, ${40 + i * 5}, 8, ${0.45 + (i % 2) * 0.2})`,
              top: '50%', left: '50%',
              transform: `translate(${x - 3}px, ${y - 3}px)`,
            }} />
          );
        })}
      </div>

      {/* 3D Coffee Cup — CSS perspective */}
      <div
        ref={containerRef}
        style={{
          position: 'absolute',
          top: '50%', left: '50%',
          transform: 'translate(-50%, -50%)',
          perspective: 800,
          '--rx': '0deg',
          '--ry': '0deg',
        } as React.CSSProperties}
      >
        <div style={{
          width: 140, height: 150,
          transformStyle: 'preserve-3d',
          animation: 'floatCup 3.5s ease-in-out infinite',
          transform: 'rotateX(var(--rx)) rotateY(var(--ry))',
          transition: 'transform 0.1s ease-out',
        }}>
          {/* Cup body */}
          <div style={{
            position: 'absolute', bottom: 0, left: '50%',
            width: 120, height: 110,
            transform: 'translateX(-50%)',
            background: 'linear-gradient(135deg, #fdfbf7 0%, #e8dcc8 50%, #c4a882 100%)',
            borderRadius: '8px 8px 40px 40px',
            boxShadow: `
              inset -8px 0 20px rgba(0,0,0,0.15),
              inset 8px 0 12px rgba(255,255,255,0.3),
              0 20px 60px rgba(0,0,0,0.6),
              0 0 40px rgba(212,117,41,0.2)
            `,
          }}>
            {/* Coffee top */}
            <div style={{
              position: 'absolute', top: 8, left: 8, right: 8, height: 28,
              borderRadius: '50%',
              background: 'radial-gradient(ellipse at 40% 35%, #6b3a1f 0%, #3e2209 50%, #1e0f04 100%)',
              boxShadow: 'inset 0 4px 12px rgba(0,0,0,0.5), 0 2px 8px rgba(0,0,0,0.3)',
            }}>
              {/* Latte art swirl */}
              <div style={{
                position: 'absolute', top: '20%', left: '25%',
                width: '50%', height: '60%',
                borderRadius: '50%',
                background: 'rgba(253,251,247,0.12)',
                transform: 'rotate(-30deg) scaleX(0.6)',
              }} />
            </div>
          </div>
          {/* Handle */}
          <div style={{
            position: 'absolute', right: -28, bottom: 28,
            width: 28, height: 50,
            border: '8px solid',
            borderColor: 'transparent #c4a882 transparent transparent',
            borderRadius: '0 50% 50% 0',
            boxShadow: 'inset -2px 0 6px rgba(0,0,0,0.2)',
          }} />
          {/* Saucer */}
          <div style={{
            position: 'absolute', bottom: -16, left: '50%',
            width: 150, height: 18,
            transform: 'translateX(-50%)',
            background: 'linear-gradient(135deg, #f0e8d5, #c9b08a)',
            borderRadius: '50%',
            boxShadow: '0 8px 30px rgba(0,0,0,0.5), 0 0 20px rgba(212,117,41,0.15)',
          }} />
          {/* Steam threads */}
          {[
            { left: '28%', delay: '0s', anim: 'steamRise1' },
            { left: '50%', delay: '0.6s', anim: 'steamRise2' },
            { left: '68%', delay: '1.2s', anim: 'steamRise3' },
          ].map((s, i) => (
            <div key={i} style={{
              position: 'absolute', bottom: 108,
              left: s.left,
              width: 4, height: 40,
              background: 'linear-gradient(to top, rgba(255,245,224,0.6), transparent)',
              borderRadius: 4,
              filter: 'blur(2px)',
              animation: `${s.anim} 2.8s ease-in-out ${s.delay} infinite`,
              transformOrigin: 'bottom center',
            }} />
          ))}
        </div>
      </div>

      {/* Text content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center" style={{ zIndex: 10, marginTop: 120 }}>
        <p style={{
          color: '#d47529',
          letterSpacing: '0.35em',
          fontSize: '0.75rem',
          textTransform: 'uppercase',
          fontFamily: 'var(--app-font-sans)',
          marginBottom: '1rem',
          opacity: 0.9,
        }}>
          Crafted with love
        </p>
        <h1 style={{
          fontFamily: 'var(--app-font-serif)',
          fontWeight: 900,
          lineHeight: 1,
          color: '#fdfbf7',
          fontSize: 'clamp(3rem, 9vw, 7.5rem)',
          textShadow: '0 0 100px rgba(212,117,41,0.5), 0 4px 30px rgba(0,0,0,0.8)',
          marginBottom: '1.25rem',
          background: 'linear-gradient(135deg, #fdfbf7 30%, #e8c99a 70%, #d47529 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          backgroundSize: '200% auto',
          animation: 'shimmer 6s linear infinite',
        }}>
          Happy Cafe
        </h1>
        <p style={{
          fontFamily: 'var(--app-font-sans)',
          color: 'rgba(253,251,247,0.7)',
          fontSize: 'clamp(0.95rem, 2vw, 1.2rem)',
          maxWidth: 480,
          textAlign: 'center',
          lineHeight: 1.7,
          textShadow: '0 2px 12px rgba(0,0,0,0.6)',
          marginBottom: '2.5rem',
        }}>
          Your neighborhood sanctuary for extraordinary coffee. Every cup tells a story.
        </p>
        <a
          href="#menu"
          style={{
            fontFamily: 'var(--app-font-sans)',
            fontWeight: 700,
            color: '#1a0d02',
            background: 'linear-gradient(135deg, #d47529, #e8973a)',
            padding: '14px 44px',
            borderRadius: 100,
            fontSize: '0.82rem',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            boxShadow: '0 0 40px rgba(212,117,41,0.5), 0 4px 20px rgba(0,0,0,0.4)',
            textDecoration: 'none',
            display: 'inline-block',
            transition: 'all 0.3s',
          }}
        >
          Explore Menu
        </a>
      </div>

      {/* Scroll indicator */}
      <div style={{
        position: 'absolute', bottom: 32, left: '50%', transform: 'translateX(-50%)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
        zIndex: 10,
      }}>
        <span style={{ color: 'rgba(253,251,247,0.35)', fontSize: '0.6rem', letterSpacing: '0.3em', textTransform: 'uppercase', fontFamily: 'var(--app-font-sans)' }}>Scroll</span>
        <div style={{
          width: 2, height: 48,
          background: 'linear-gradient(to bottom, rgba(212,117,41,0.8), transparent)',
          animation: 'scrollDrop 2s ease-in-out infinite',
        }} />
      </div>
    </div>
  );
}
