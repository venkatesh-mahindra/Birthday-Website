'use client'

import { useEffect } from 'react'
import gsap from 'gsap'
import confetti from 'canvas-confetti'

export default function FinalPage() {
  useEffect(() => {
    // Trigger confetti
    confetti({
      particleCount: 150,
      spread: 180,
      origin: { y: 0.5 },
      colors: ['#D90429', '#D66BA0', '#F7A8C4', '#FFF4F4', '#FFD700'],
    })

    // Animate floating hearts
    const hearts = document.querySelectorAll('.floating-heart-final')
    hearts.forEach((heart, index) => {
      gsap.to(heart, {
        y: -Math.random() * 200 - 100,
        opacity: 0,
        duration: Math.random() * 2 + 3,
        delay: Math.random() * 0.5,
        ease: 'power1.out',
      })
    })

    // Typewriter animation
    const message = document.querySelector('.typewriter-message')
    if (message) {
      gsap.fromTo(
        message,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }
      )
    }

    // Pulsing hearts
    const pulsingHearts = document.querySelectorAll('.pulsing-heart')
    pulsingHearts.forEach((heart, index) => {
      gsap.to(heart, {
        scale: 1.3,
        duration: 0.6,
        repeat: -1,
        yoyo: true,
        delay: index * 0.1,
      })
    })

    // Card glow animation
    const card = document.querySelector('.final-card')
    if (card) {
      gsap.fromTo(
        card,
        { scale: 0.9, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1, ease: 'back.out(1.2)' }
      )

      gsap.to(card, {
        boxShadow: '0 0 60px rgba(217, 4, 41, 0.5)',
        duration: 2,
        repeat: -1,
        yoyo: true,
      })
    }
  }, [])

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center p-4 relative overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #F3DDE5 0%, #FFF4F4 100%)',
      }}
    >
      {/* Floating hearts background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[
          { left: 5,  top: 10 }, { left: 20, top: 40 }, { left: 38, top: 70 },
          { left: 55, top: 25 }, { left: 72, top: 55 }, { left: 88, top: 80 },
          { left: 15, top: 85 }, { left: 30, top: 15 }, { left: 62, top: 45 },
          { left: 78, top: 5  }, { left: 45, top: 90 }, { left: 92, top: 35 },
          { left: 8,  top: 60 }, { left: 50, top: 50 }, { left: 25, top: 30 },
          { left: 68, top: 75 }, { left: 82, top: 20 }, { left: 40, top: 5  },
          { left: 12, top: 95 }, { left: 95, top: 65 },
        ].map((pos, i) => (
          <div
            key={i}
            className="floating-heart-final absolute text-5xl opacity-30"
            style={{
              left: `${pos.left}%`,
              top: `${pos.top}%`,
            }}
          >
            ♥️
          </div>
        ))}
      </div>

      {/* Sparkles and decorative elements */}
      <div className="absolute inset-0 pointer-events-none">
        {[
          { left: 10, top: 20, dur: 2.5 }, { left: 30, top: 60, dur: 3.2 },
          { left: 55, top: 35, dur: 2.8 }, { left: 75, top: 80, dur: 3.6 },
          { left: 90, top: 15, dur: 2.2 }, { left: 42, top: 70, dur: 3.0 },
          { left: 18, top: 50, dur: 2.7 }, { left: 65, top: 10, dur: 3.4 },
        ].map((item, i) => (
          <div
            key={i}
            className="absolute text-2xl opacity-40"
            style={{
              left: `${item.left}%`,
              top: `${item.top}%`,
              animation: `sparkle ${item.dur}s infinite`,
            }}
          >
            ✨
          </div>
        ))}
      </div>

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-2xl px-2 sm:px-4">
        {/* Title */}
        <div className="text-center mb-6 sm:mb-8">
          <div className="flex justify-center gap-2 mb-4 sm:mb-6">
            <span className="pulsing-heart text-4xl sm:text-5xl">♥️</span>
            <span className="pulsing-heart text-4xl sm:text-5xl">♥️</span>
            <span className="pulsing-heart text-4xl sm:text-5xl">♥️</span>
          </div>

          <h1
            className="text-4xl sm:text-5xl md:text-6xl font-bold"
            style={{ color: '#5B2333' }}
          >
            Forever With You
          </h1>
        </div>

        {/* Card */}
        <div
          className="final-card rounded-3xl p-6 sm:p-8 md:p-12 mb-6 sm:mb-8"
          style={{
            background: 'linear-gradient(135deg, rgba(255, 244, 244, 0.95) 0%, rgba(247, 168, 196, 0.1) 100%)',
            backdropFilter: 'blur(10px)',
            border: '2px solid rgba(214, 107, 160, 0.3)',
            boxShadow: '0 20px 60px rgba(91, 35, 51, 0.2)',
          }}
        >
          {/* Message */}
          <div className="typewriter-message text-center">
            <p
              className="text-xl sm:text-2xl md:text-3xl leading-relaxed font-bold mb-6"
              style={{
                color: '#5B2333',
                letterSpacing: '0.5px',
              }}
            >
              I love you so much
            </p>

            <p
              className="text-lg sm:text-xl md:text-2xl leading-relaxed mb-6"
              style={{
                color: '#5B2333',
              }}
            >
              and I hope to spend my days
            </p>

            <p
              className="text-lg sm:text-xl md:text-2xl leading-relaxed"
              style={{
                color: '#D90429',
                fontSize: '1.75rem',
              }}
            >
              with you for the rest of my life.
            </p>
          </div>

          {/* Signature */}
          <div className="flex justify-center gap-2 mt-8">
            <span className="text-4xl">♥️</span>
            <span className="text-3xl" style={{ color: '#D66BA0' }}>
              Always Yours
            </span>
            <span className="text-4xl">♥️</span>
          </div>
        </div>

        {/* Bottom decoration */}
        <div className="flex justify-center gap-4 mb-6">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="text-4xl animate-bounce" style={{ animationDelay: `${i * 0.1}s` }}>
              ✨
            </div>
          ))}
        </div>

        {/* Footer message */}
        <p
          className="text-center text-sm md:text-base font-semibold"
          style={{ color: '#5B2333', fontFamily: 'var(--font-bricolage), Bricolage Grotesque, sans-serif' }}
        >
          Happy Birthday to you BACHEE!! ♥️
        </p>
      </div>

      <style jsx>{`
        @keyframes sparkle {
          0%, 100% {
            opacity: 0.3;
            transform: scale(1);
          }
          50% {
            opacity: 0.8;
            transform: scale(1.2);
          }
        }
      `}</style>
    </div>
  )
}
