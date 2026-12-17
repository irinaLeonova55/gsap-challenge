import { useRef } from "react"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"

gsap.registerPlugin(useGSAP)

const Focus = () => {
    const containerRef = useRef(null);//stageRef
    const bgRef = useRef(null)//
    const nClones = 4;//
    const items = Array.from({length:nClones * 2});//

    useGSAP(() => {
        const bg= bgRef.current;//
        const clones = gsap.utils.toArray('.clone', bg)
        
        for (let i = 0; i < nClones; i++) {
            const clone1 = clones[i * 2];
            const clone2 = clones[i * 2 + 1];
            const duration = 4

            gsap.timeline({
                repeat: -1,
                onRepeat: () => {
                    bg.append(clone1);
                    bg.append(clone2)
                }
            })
            .fromTo([clone1, clone2], {
                position: 'absolute',
                scaleY: 0.7
            }, {
                duration: duration,
                y: (j) => {
                  const distance = window.innerHeight / 2 + 50;
                  return j % 2 ? distance : -distance;
                },
                x: (i) => {
                    return i % 2 ? 350 : -350},
                scaleY: 1.1,
                ease: "none"
            })
            .play(i/nClones * duration)
        }
    }, { scope: containerRef})
    
  return (
    <div ref={containerRef} className="focus-section relative w-full h-screen min-h-100 flex flex-col justify-center items-center bg-[#162436] m-0 p-0 overflow-hidden font-[Inter] font-bold text-[clamp(3.5rem,11vw,11rem)] tracking-[-0.08em] uppercase leading-[0.85]">
      <div ref={bgRef} className="relative h-full flex flex-col justify-center items-center z-0">
      {items.map((_, index) => (
          <div key={index} className="clone block text-[#162436] bg-[#162436] shadow-[0px_0px_15px_#162436] px-2 pt-2  [-webkit-text-stroke:2px_#F4F1EA] z-2 whitespace-nowrap">MOVEMENT</div>
        ))}
    </div>
          <div className="word absolute text-[#D93829] bg-[#162436] px-2 pt-2 shadow-[0px_0px_15px_#162436] whitespace-nowrap">MOVEMENT</div>

    </div>
  )
}

export default Focus
