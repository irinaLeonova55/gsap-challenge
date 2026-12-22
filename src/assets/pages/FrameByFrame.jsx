import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(useGSAP, SplitText)

const FrameByFrame = () => {
  const containerRef = useRef(null)


  useGSAP(() => {
    const tl = gsap.timeline()
    const splitDesc = SplitText.create('.text-desc', {
      type: 'lines', 
      mask: 'lines'
    })


    tl.from('.first-word', {
      y: -80,
      opacity: 0,
      duration: 1.2,
      ease: 'power4.out',
    })
    tl.from('.second-word', {
      y: 80,
      opacity: 0,
      duration: 1.2,
      ease: 'power4.out',
    }, '<')
    tl.from('.middle-word', {
      xPercent: -30,
      opacity: 0,
      duration: 0.8,
      ease: 'power4.out',
    }, '-=0.4')
    tl.from(splitDesc.lines, {
      y: 20,
      opacity: 0,
      stagger: (index) => index * 0.1
    }, '-=0.7')

    return () => splitDesc.revert()

  }, { scope: containerRef })
  return (
    <div ref={containerRef} className="bg-white flex justify-between w-full h-full px-12 pt-10 overflow-hidden">
      <div className="relative h-full">
        <span className="first-word absolute bottom-[0.41em] left-0 block text-[28em] font-[Inter] font-bold leading-none tracking-[-0.115em] ml-[-0.03em] z-0 text-[#131210]">frame</span>
  
          <span className="inline-block middle-word absolute bottom-[0.42em] left-[3.02em] text-[15.8em] leading-none tracking-[-0.1em] text-[#EC1C24] font-bold font-[Inter] z-1">by</span>
          
        <span className="second-word absolute bottom-[-0.136em] left-0 block text-[28em] font-bold leading-none tracking-[-0.115em] ml-[-0.03em] z-0 text-[#131210] font-[Inter]">frame</span>
      </div>
      <div className="flex flex-col gap-7 h-full max-w-58 text-xl font-medium text-[#222222] leading-[1.3] tracking-[0.02em] font-[Inter]">
        <p className="text-desc">motion & engineering built for 60 fps</p>
        <p className="text-desc">where smooth physics meet clean architecture and fluid transitions</p>
        <p className="text-desc">crafted with
          <br/>react & webgl
          <br/>shaders
          <br/>micro-interactions</p>
      </div>
    </div>
  )
}

export default FrameByFrame;

