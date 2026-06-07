'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import gsap from 'gsap'
import confetti from 'canvas-confetti'

export default function LoadingPage() {
  const router = useRouter()

  useEffect(() => {
    // Gift box animation sequence
    const giftBox = document.querySelector('.gift-box')
    const giftRibbon = document.querySelector('.gift-ribbon')
    const screen = document.querySelector('.loading-screen')

    if (!giftBox || !giftRibbon || !screen) return

    // Timeline for gift animation
    const tl = gsap.timeline()

    // Shake the gift
    tl.to(giftBox, {
      x: 10,
      duration: 0.1,
      repeat: 8,
      yoyo: true,
      ease: 'power1.inOut',
    })

    // Open ribbon
    tl.to(
      giftRibbon,
      {
        scaleY: 0,
        opacity: 0,
        duration: 0.5,
        ease: 'back.in(1.5)',
      },
      '-=0.3'
    )

    // Glow effect
    tl.to(
      giftBox,
      {
        boxShadow: '0 0 60px rgba(217, 4, 41, 0.8)',
        duration: 0.6,
      },
      '-=0.3'
    )

    // Confetti burst
    tl.call(() => {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#D90429', '#D66BA0', '#F7A8C4', '#FFF4F4'],
      })
    })

    // Fade to next page
    tl.to(
      screen,
      {
        opacity: 0,
        duration: 0.8,
        delay: 1,
      },
      '-=0.5'
    )

    // Navigate after animation
    tl.call(() => {
      router.push('/letter')
    })
  }, [router])

  return (
    <div
      className="loading-screen min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #F3DDE5 0%, #FFF4F4 100%)' }}
    >
      {/* Floating hearts background */}
      <div className="absolute inset-0 overflow-hidden">
        {[
          { left: 12, top: 20 }, { left: 35, top: 65 }, { left: 58, top: 10 },
          { left: 80, top: 45 }, { left: 5,  top: 75 }, { left: 48, top: 30 },
          { left: 70, top: 85 }, { left: 22, top: 50 }, { left: 90, top: 15 },
          { left: 42, top: 60 },
        ].map((pos, i) => (
          <div
            key={i}
            className="floating-heart-bg absolute text-5xl opacity-20"
            style={{
              left: `${pos.left}%`,
              top: `${pos.top}%`,
              animation: `float ${4 + i * 0.5}s ease-in-out infinite`,
            }}
          >
            ♥️
          </div>
        ))}
      </div>

      <div className="relative z-10 flex flex-col items-center gap-8">
        {/* Gift Box */}
        <div className="gift-box relative" style={{ perspective: '1000px' }}>
          <div
            className="w-32 h-32 flex items-center justify-center text-8xl rounded-lg shadow-2xl"
            style={{
              background: 'linear-gradient(135deg, #D66BA0 0%, #D90429 100%)',
              boxShadow: '0 20px 60px rgba(91, 35, 51, 0.4)',
            }}
          >
            🎁
          </div>

          {/* Ribbon */}
          <div
            className="gift-ribbon absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
            style={{
              width: '140px',
              height: '140px',
              borderRadius: '50%',
              border: '8px solid #FFD700',
              boxShadow: '0 0 30px rgba(255, 215, 0, 0.5)',
            }}
          />
        </div>

        {/* Loading Text */}
        <div className="text-center">
          <h2
            className="text-2xl sm:text-3xl font-bold mb-4"
            style={{ color: '#5B2333' }}
          >
            Loading Your Gift...
          </h2>

          {/* Animated dots */}
          <div className="flex justify-center gap-2 h-8">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="w-3 h-3 rounded-full"
                style={{
                  background: '#D66BA0',
                  animation: `bounce 1.4s infinite ${i * 0.2}s`,
                }}
              />
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-20px) rotate(10deg);
          }
        }

        @keyframes bounce {
          0%, 80%, 100% {
            opacity: 0.5;
            transform: translateY(0);
          }
          40% {
            opacity: 1;
            transform: translateY(-10px);
          }
        }
      `}</style>
    </div>
  )
}
