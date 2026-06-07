'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import gsap from 'gsap'

const CORRECT_PIN = '08062008'

export default function KeypadPage() {
  const [enteredCode, setEnteredCode] = useState('')
  const [isWrong, setIsWrong] = useState(false)
  const router = useRouter()

  const addNumber = (num: number) => {
    if (isWrong) return
    if (enteredCode.length < 8) {
      const newCode = enteredCode + num
      setEnteredCode(newCode)

      // Animate heart fill
      const hearts = document.querySelectorAll('.heart')
      if (hearts[newCode.length - 1]) {
        gsap.fromTo(
          hearts[newCode.length - 1],
          { scale: 0, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.4, ease: 'elastic.out(1.5)' }
        )
      }

      // Check if complete
      if (newCode.length === 8) {
        setTimeout(() => {
          if (newCode === CORRECT_PIN) {
            showHeartAnimation()
          } else {
            showWrongAnimation()
          }
        }, 200)
      }
    }
  }

  const showHeartAnimation = () => {
    const popup = document.querySelector('.heart-popup')
    if (popup) {
      gsap.fromTo(
        popup,
        { scale: 0, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.6, ease: 'back.out(1.7)' }
      )
      gsap.to(popup, {
        boxShadow: '0 0 40px rgba(217, 4, 41, 0.6)',
        duration: 0.8,
        repeat: 3,
        yoyo: true,
      })
      gsap.to(popup, {
        y: -20,
        duration: 0.6,
        delay: 0.5,
        ease: 'sine.inOut',
      })
      setTimeout(() => {
        router.push('/loading')
      }, 2500)
    }
  }

  const showWrongAnimation = () => {
    setIsWrong(true)
    // Shake the keypad
    const keypad = document.querySelector('.keypad-box')
    if (keypad) {
      gsap.to(keypad, {
        x: 10,
        duration: 0.07,
        repeat: 7,
        yoyo: true,
        ease: 'power1.inOut',
        onComplete: () => {
          gsap.to(keypad, { x: 0 })
        },
      })
    }
    // Flash hearts red
    const hearts = document.querySelectorAll('.heart')
    hearts.forEach((h) => {
      gsap.to(h, { scale: 0.8, duration: 0.15, yoyo: true, repeat: 3 })
    })
    // Reset after 1.2s
    setTimeout(() => {
      setEnteredCode('')
      setIsWrong(false)
      // Reset heart opacities
      const allHearts = document.querySelectorAll('.heart')
      allHearts.forEach((h) => {
        gsap.to(h, { scale: 1, opacity: 0.2, duration: 0.2 })
      })
    }, 1200)
  }

  const clearNumber = () => {
    if (isWrong) return
    if (enteredCode.length > 0) {
      const newCode = enteredCode.slice(0, -1)
      setEnteredCode(newCode)
      const hearts = document.querySelectorAll('.heart')
      if (hearts[enteredCode.length - 1]) {
        gsap.to(hearts[enteredCode.length - 1], {
          scale: 0,
          opacity: 0,
          duration: 0.2,
        })
      }
    }
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4"
      style={{ background: 'linear-gradient(135deg, #F3DDE5 0%, #FFF4F4 100%)' }}
    >
      <div className="text-center w-full max-w-sm sm:max-w-md px-2 sm:px-4">
        {/* Heart Popup Animation — correct PIN */}
        <div
          className="heart-popup fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none z-50"
          style={{ display: enteredCode.length === 8 && !isWrong && enteredCode === CORRECT_PIN ? 'block' : 'none' }}
        >
          <div className="text-7xl sm:text-8xl animate-pulse">♥️</div>
        </div>

        {/* Title */}
        <h1
          className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 sm:mb-8 text-center"
          style={{ color: '#5B2333' }}
        >
          Enter the Special Date
        </h1>

        {/* Hearts Display */}
        <div className="flex justify-center gap-1 sm:gap-2 mb-4 h-12 sm:h-16">
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="heart w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center text-2xl sm:text-3xl"
              style={{
                opacity: i < enteredCode.length ? 1 : 0.2,
                transition: 'opacity 0.3s ease',
              }}
            >
              {i < enteredCode.length ? (isWrong ? '❌' : '♥️') : '🤍'}
            </div>
          ))}
        </div>

        {/* Wrong PIN message */}
        <div className="h-6 mb-4">
          {isWrong && (
            <p className="text-sm font-semibold animate-pulse" style={{ color: '#D90429' }}>
              Wrong date! Try again ♥️
            </p>
          )}
        </div>

        {/* Keypad */}
        <div className="keypad-box bg-white rounded-2xl p-4 sm:p-6 shadow-xl mb-4 sm:mb-6" style={{ boxShadow: '0 10px 40px rgba(91, 35, 51, 0.15)' }}>
          {/* Row 1 */}
          <div className="grid grid-cols-3 gap-2 sm:gap-3 mb-2 sm:mb-3">
            {[1, 2, 3].map((num) => (
              <button
                key={num}
                onClick={() => addNumber(num)}
                className="py-3 sm:py-4 text-white text-xl sm:text-2xl font-bold rounded-xl transition-all duration-200 hover:shadow-lg hover:scale-105 active:scale-95"
                style={{ background: 'linear-gradient(135deg, #D66BA0 0%, #D90429 100%)' }}
              >
                {num}
              </button>
            ))}
          </div>
          {/* Row 2 */}
          <div className="grid grid-cols-3 gap-2 sm:gap-3 mb-2 sm:mb-3">
            {[4, 5, 6].map((num) => (
              <button
                key={num}
                onClick={() => addNumber(num)}
                className="py-3 sm:py-4 text-white text-xl sm:text-2xl font-bold rounded-xl transition-all duration-200 hover:shadow-lg hover:scale-105 active:scale-95"
                style={{ background: 'linear-gradient(135deg, #D66BA0 0%, #D90429 100%)' }}
              >
                {num}
              </button>
            ))}
          </div>
          {/* Row 3 */}
          <div className="grid grid-cols-3 gap-2 sm:gap-3 mb-2 sm:mb-3">
            {[7, 8, 9].map((num) => (
              <button
                key={num}
                onClick={() => addNumber(num)}
                className="py-3 sm:py-4 text-white text-xl sm:text-2xl font-bold rounded-xl transition-all duration-200 hover:shadow-lg hover:scale-105 active:scale-95"
                style={{ background: 'linear-gradient(135deg, #D66BA0 0%, #D90429 100%)' }}
              >
                {num}
              </button>
            ))}
          </div>
          {/* Row 4 */}
          <div className="grid grid-cols-3 gap-2 sm:gap-3">
            <button
              onClick={clearNumber}
              className="col-span-2 py-3 sm:py-4 text-white text-base sm:text-lg font-bold rounded-xl transition-all duration-200 hover:shadow-lg hover:scale-105 active:scale-95"
              style={{ background: 'linear-gradient(135deg, #F7A8C4 0%, #D66BA0 100%)' }}
            >
              Clear
            </button>
            <button
              onClick={() => addNumber(0)}
              className="py-3 sm:py-4 text-white text-xl sm:text-2xl font-bold rounded-xl transition-all duration-200 hover:shadow-lg hover:scale-105 active:scale-95"
              style={{ background: 'linear-gradient(135deg, #D66BA0 0%, #D90429 100%)' }}
            >
              0
            </button>
          </div>
        </div>

        {/* Instructions */}
        <p className="text-center text-sm sm:text-base" style={{ color: '#5B2333' }}>
          Enter the 8-digit Special date.
        </p>
      </div>

      <FloatingHearts />
    </div>
  )
}

function FloatingHearts() {
  useEffect(() => {
    const hearts = document.querySelectorAll('.floating-heart')
    hearts.forEach((heart) => {
      const duration = Math.random() * 3 + 4
      gsap.to(heart, {
        y: -window.innerHeight - 100,
        opacity: 0,
        duration: duration,
        ease: 'none',
        repeat: -1,
        delay: Math.random() * 2,
      })
    })
  }, [])

  return (
    <>
      {[5, 22, 45, 68, 88].map((left, i) => (
        <div
          key={i}
          className="floating-heart fixed text-4xl opacity-30 pointer-events-none"
          style={{
            left: `${left}%`,
            bottom: '-50px',
          }}
        >
          ♥️
        </div>
      ))}
    </>
  )
}
