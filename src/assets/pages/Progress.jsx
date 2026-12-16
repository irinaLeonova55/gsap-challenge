import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import { SplitText } from "gsap/SplitText"
import { useRef } from "react"

gsap.registerPlugin(useGSAP, SplitText)

const Progress = () => {
  const containerRef = useRef(null)

  useGSAP(() => {
    const split = SplitText.create('.title', {
      type: 'chars'
    })

    gsap.to(split.chars, {
      scaleY: (index) => 1 + (index * 0.15),
      transformOrigin: 'bottom center',
      stagger: {
        each: (index) => index * 0.1,
        repeat: 1,
        yoyo: 1
      },
      duration: 3,
      ease: 'power3.out',
      repeat: -1,
      repeatDelay: 3.5
    })

    return () => split.revert()

  }, { scope: containerRef })

  return (
    <div ref={containerRef} className='flex justify-center items-end w-full h-full bg-[#82241F] pb-40'>
      <h1 className="title text-[#a7d4e4] text-[300px] font-[Antonio] uppercase font-bold tracking-[-0.06em] leading-[1]">Progress</h1>
    </div>
  )
}

export default Progress
