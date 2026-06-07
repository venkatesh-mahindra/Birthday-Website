'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import gsap from 'gsap'

export default function SongPage() {
  const router = useRouter()

  useEffect(() => {
    // Animate floating hearts
    const hearts = document.querySelectorAll('.floating-heart-song')
    hearts.forEach((heart) => {
      gsap.to(heart, {
        y: -30,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })
    })

    // Scale animation on load
    const card = document.querySelector('.song-card')
    if (card) {
      gsap.fromTo(
        card,
        { scale: 0.8, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.8, ease: 'back.out(1.2)' }
      )
    }

    // Image entrance
    const img = document.querySelector('.couple-image-wrap')
    if (img) {
      gsap.fromTo(
        img,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, ease: 'power2.out', delay: 0.2 }
      )
    }
  }, [])

  const handleNext = () => {
    router.push('/final')
  }

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center p-4"
      style={{ background: 'linear-gradient(135deg, #F3DDE5 0%, #FFF4F4 100%)' }}
    >
      {/* Floating hearts background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="floating-heart-song absolute text-4xl sm:text-5xl opacity-25"
            style={{
              left: `${(i * 100) / 12}%`,
              top: `${[63, 49, 40, 28, 10, 75, 14, 49, 40, 23, 10, 23][i] ?? 50}%`,
            }}
          >
            ♥️
          </div>
        ))}
      </div>

      <div className="relative z-10 w-full max-w-lg px-2 sm:px-4">
        {/* Couple Image */}
        <div className="couple-image-wrap text-center mb-6 sm:mb-8">
          <div
            className="relative w-56 h-56 sm:w-72 sm:h-72 mx-auto rounded-2xl overflow-hidden shadow-2xl"
            style={{
              boxShadow: '0 20px 60px rgba(91, 35, 51, 0.3)',
              border: '3px solid rgba(214, 107, 160, 0.5)',
            }}
          >
            <Image
              src="/couple.jpg"
              alt="Our special moment"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>

        {/* Title */}
        <h2
          className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-6 sm:mb-8"
          style={{ color: '#5B2333' }}
        >
          Here&apos;s Our Song 🎵
        </h2>

        {/* Glass morphism card */}
        <div
          className="song-card rounded-3xl backdrop-blur-md p-5 sm:p-8 md:p-10 shadow-2xl border"
          style={{
            background: 'rgba(255, 244, 244, 0.85)',
            borderColor: 'rgba(214, 107, 160, 0.3)',
            boxShadow: '0 8px 32px rgba(91, 35, 51, 0.15)',
          }}
        >
          {/* Spotify Embed */}
          <div className="mb-6 sm:mb-8 rounded-2xl overflow-hidden">
            <iframe
              style={{ borderRadius: '16px' }}
              src="https://open.spotify.com/embed/track/2YUKv8mlj6iLWJPluKnazS?utm_source=generator&theme=0"
              width="100%"
              height="152"
              frameBorder="0"
              allowFullScreen
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
            />
          </div>

          {/* Description */}
          <p
            className="text-center text-sm sm:text-base mb-6 sm:mb-8 leading-relaxed"
            style={{ color: '#5B2333' }}
          >
            This song reminds me of you and all the beautiful moments we&apos;ve shared together. Every time I hear it, I think of your smile and the warmth you bring to my life. ♥️
          </p>

          {/* Next Button */}
          <button
            onClick={handleNext}
            className="w-full py-3 text-white font-bold text-base sm:text-lg rounded-xl transition-all duration-200 hover:shadow-lg hover:scale-105 active:scale-95"
            style={{
              background: 'linear-gradient(135deg, #D66BA0 0%, #D90429 100%)',
            }}
          >
            Continue ♥️
          </button>
        </div>

        {/* Additional hearts for decoration */}
        <div className="flex justify-center gap-4 mt-6 sm:mt-8">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="text-3xl sm:text-4xl">
              ♥️
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
