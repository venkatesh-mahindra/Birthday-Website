'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import gsap from 'gsap'

export default function LetterPage() {
  const [isOpen, setIsOpen] = useState(false)
  const router = useRouter()

  const openEnvelope = () => {
    if (!isOpen) {
      setIsOpen(true)

      // Envelope flap animation
      const flap = document.querySelector('.envelope-flap')
      const letter = document.querySelector('.letter-content')

      if (flap) {
        gsap.to(flap, {
          rotateX: -180,
          duration: 0.8,
          ease: 'back.out(1.2)',
          transformOrigin: 'top center',
          perspective: 1000,
        })
      }

      if (letter) {
        gsap.fromTo(
          letter,
          { y: 0, opacity: 0 },
          {
            y: -20,
            opacity: 1,
            duration: 0.8,
            delay: 0.2,
            ease: 'power2.out',
          }
        )
      }
    }
  }

  const handleContinue = () => {
    router.push('/song')
  }

  useEffect(() => {
    // Add background music (optional - you can add a link to audio)
    // const audio = new Audio('/song.mp3')
    // audio.play()
  }, [])

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center p-4"
      style={{ background: 'linear-gradient(135deg, #F3DDE5 0%, #FFF4F4 100%)' }}
    >
      <div className="w-full max-w-xl sm:max-w-2xl px-2 sm:px-4">
        {/* Floating hearts */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[
            { left: 8,  top: 15 }, { left: 25, top: 55 }, { left: 48, top: 30 },
            { left: 70, top: 75 }, { left: 85, top: 20 }, { left: 15, top: 80 },
            { left: 60, top: 45 }, { left: 38, top: 90 },
          ].map((pos, i) => (
            <div
              key={i}
              className="floating-heart-bg absolute text-4xl opacity-20"
              style={{
                left: `${pos.left}%`,
                top: `${pos.top}%`,
                animation: `float ${5 + i * 0.3}s ease-in-out infinite`,
              }}
            >
              ♥️
            </div>
          ))}
        </div>

        <div className="relative z-10">
          {/* Envelope Container */}
          {!isOpen && (
            <div className="flex justify-center mb-8">
              <div
                className="cursor-pointer relative"
                onClick={openEnvelope}
                style={{ perspective: '1200px' }}
              >
                {/* Envelope Back */}
                <div
                  className="w-80 h-48 rounded-lg shadow-2xl flex items-center justify-center"
                  style={{
                    background: 'linear-gradient(135deg, #FFF4F4 0%, #F7A8C4 100%)',
                    boxShadow: '0 20px 60px rgba(91, 35, 51, 0.2)',
                  }}
                >
                  {/* Envelope Flap */}
                  <div
                    className="envelope-flap absolute top-0 left-0 right-0 h-24 rounded-t-lg origin-top"
                    style={{
                      background: 'linear-gradient(135deg, #D66BA0 0%, #D90429 100%)',
                      transformStyle: 'preserve-3d',
                      transform: 'rotateX(0)',
                    }}
                  >
                    {/* Flap fold line */}
                    <div
                      className="absolute bottom-0 left-0 right-0 border-t-2"
                      style={{ borderColor: 'rgba(91, 35, 51, 0.2)' }}
                    />
                  </div>

                  {/* Envelope Icon/Text */}
                  <div className="text-center pt-8">
                    <div className="text-6xl mb-4">✉️</div>
                    <p
                      className="text-lg font-semibold"
                      style={{ color: '#5B2333' }}
                    >
                      Click to Open
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Letter Content */}
          {isOpen && (
            <div className="letter-content animate-in fade-in duration-500">
              <div
                className="bg-white rounded-2xl p-6 sm:p-8 md:p-12 shadow-2xl"
                style={{
                  background: 'linear-gradient(135deg, #FFF4F4 0%, rgba(255, 244, 244, 0.9) 100%)',
                  boxShadow: '0 20px 60px rgba(91, 35, 51, 0.2)',
                }}
              >
                {/* Letter Header */}
                <div className="mb-6 sm:mb-8 border-b-2 pb-4 sm:pb-6" style={{ borderColor: '#D66BA0' }}>
                  <h1
                    className="text-3xl sm:text-4xl mb-2 font-bold"
                    style={{ color: '#5B2333' }}
                  >
                    A Letter for You
                  </h1>
                  <p className="text-sm" style={{ color: '#5B2333' }}>
                    On your special day
                  </p>
                </div>

                {/* Letter Content */}
                <div className="mb-6 sm:mb-8 max-h-80 sm:max-h-96 overflow-y-auto pr-2">
                  <p
                    className="text-sm sm:text-base leading-relaxed mb-4"
                    style={{ color: '#5B2333' }}
                  >
                    Happy Birthday to the person who unknowingly became one of the most important parts of my life — my Sweety, my Chitti, my Bangaram, my Siri.
                  </p>

                  <p
                    className="text-sm sm:text-base leading-relaxed mb-4"
                    style={{ color: '#5B2333' }}
                  >
                    You are the first message I wait for when my day starts and the last conversation I never want to end before sleeping. Somewhere between your random talks, your care, your support, your anger, your cute fights, and your laughter… you slowly became my comfort place.
                  </p>

                  <p
                    className="text-sm sm:text-base leading-relaxed mb-4"
                    style={{ color: '#5B2333' }}
                  >
                    You came into my life at a time when everything felt uncertain, and honestly, you played a huge role in helping me rise from my downfall. When I doubted myself, you believed in me. When I felt lost, your words gave me strength. You supported me in ways you probably don&apos;t even realize, and no matter what happens, I will always be grateful for that.
                  </p>

                  <p
                    className="text-sm sm:text-base leading-relaxed mb-4"
                    style={{ color: '#5B2333' }}
                  >
                    One of my favorite things about you is how you share everything with me — your thoughts, your stories, your feelings, your random moments, and even the smallest things in your day. I genuinely enjoy listening to you, even if I act annoying sometimes. And yes, irritating you, interrupting you, teasing you, making you angry, and then secretly enjoying your reactions has honestly become one of my favorite things ever.
                  </p>

                  <p
                    className="text-sm sm:text-base leading-relaxed mb-4"
                    style={{ color: '#5B2333' }}
                  >
                    But beyond all the fun and chaos, there&apos;s something truly special about you, Siri. You are beautiful in every possible way — not just by appearance, but by heart, by soul, by the way you care for people, by the way you understand emotions, and by the warmth you carry within you. Your smile has a strange power to make even the heaviest days feel lighter, and your presence alone brings peace.
                  </p>

                  <p
                    className="text-sm sm:text-base leading-relaxed mb-4"
                    style={{ color: '#5B2333' }}
                  >
                    You deserve the kind of happiness you always wish for others. You deserve endless smiles, peaceful nights, beautiful memories, success in everything you dream of, and people who genuinely love and protect your heart carefully.
                  </p>

                  <p
                    className="text-sm sm:text-base leading-relaxed mb-4"
                    style={{ color: '#5B2333' }}
                  >
                    No matter how much we annoy each other, fight, act crazy, or tease one another, I hope you always remember one thing — you are deeply appreciated, truly valued, and very, very loved.
                  </p>

                  <p
                    className="text-sm sm:text-base leading-relaxed mb-4"
                    style={{ color: '#5B2333' }}
                  >
                    Thank you for being my safe place, my happiness, my favorite notification, my comfort person, and one of the best things that ever happened to me. And honestly… life became a little softer, happier, and more meaningful after you became a part of it.
                  </p>

                  <p
                    className="text-sm sm:text-base leading-relaxed mb-6 font-semibold"
                    style={{ color: '#5B2333' }}
                  >
                    Happy Birthday once again, my beautiful human. ♥️
                  </p>

                  <p
                    className="text-base sm:text-lg leading-relaxed font-semibold"
                    style={{ color: '#D66BA0' }}
                  >
                    Forever yours,
                    <br />
                    <span className="text-sm sm:text-base font-normal italic" style={{ color: '#5B2333' }}>
                      The person who will never stop annoying you. ♥️
                    </span>
                  </p>
                </div>

                {/* Continue Button */}
                <button
                  onClick={handleContinue}
                  className="w-full py-3 text-white font-bold text-lg rounded-xl transition-all duration-200 hover:shadow-lg hover:scale-105"
                  style={{
                    background: 'linear-gradient(135deg, #D66BA0 0%, #D90429 100%)',
                  }}
                >
                  Next ♥️
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-30px) rotate(10deg);
          }
        }
      `}</style>
    </div>
  )
}
