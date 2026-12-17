import { useRef } from "react"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import { SplitText } from "gsap/SplitText"

gsap.registerPlugin(useGSAP, SplitText)


const Ring = () => {
  const stageRef = useRef(null);
  const textRef = useRef(null);

  useGSAP(
    (context, contextSafe) => {
      let split;

      // Оборачиваем запуск в contextSafe, чтобы GSAP отслеживал анимации после промиса
      const initAnimation = contextSafe(() => {
        if (!textRef.current || !stageRef.current) return;

        gsap.set(stageRef.current, { perspective: 800 });
        gsap.set(textRef.current, {
          left: "50%",
          top: "40%",
          xPercent: -50,
          yPercent: -80,
          whiteSpace: "nowrap",
        });

        split = new SplitText('.text', {
          type: "chars",
          position: "absolute",
        });

        const chars = split.chars;
        const tl = gsap.timeline();

        tl.set(chars, {
            position: 'absolute',
          x: 0,
          xPercent: -50, // Центрируем саму букву на оси вращения
          left: "50%",
          transformPerspective: 800,
          transformOrigin: "0 0 -700", // Четкая ось вращения по центру буквы
        })
          .fromTo(
            chars,
            { rotationY: (i) => (i / chars.length) * 360 },
            { rotationY: "-=360", duration: 16, ease: "none", repeat: -1 },
            0
          )
          .fromTo(
            chars,
            { rotationX: -9 },
            { rotationX: 12, duration: 6, ease: "power3.inOut", yoyo: true, repeat: -1 },
            0
          )
          .fromTo(
            textRef.current,
            { rotation: 20 },
            { rotation: -10, duration: 10, ease: "power2.inOut", yoyo: true, repeat: -1 },
            0
          );

          chars.forEach((char, i) => {
            gsap.timeline({repeat: -1})
            .fromTo(char, {zIndex: 1000, color: '#fdd4bd'},
                     {zIndex: 1, color: '#afd472', duration: 3, ease: 'power1'}, 0)
            .to(char, {color: '#111314', duration: 4, ease: 'expo'})
            .to(char, {color: '#afd472', duration: 4, ease: 'power3.in'})
            .to(char, {color: '#f37f94', duration: 2, ease: 'none'})
            .to(char, {zIndex: 1000, color: '#fdd4bd', duration: 3, ease: 'power3.inOut'})
            .progress(1 - i / chars.length);
                    })
            
      });

      document.fonts.ready.then(initAnimation);

      return () => {
        if (split) split.revert();
      };
    },
    { scope: stageRef }
  );

  return (
    <div ref={stageRef} className="stage relative w-full h-screen overflow-hidden bg-[#111314] font-[Antonio] font-medium text-[150px] select-none">
      <div ref={textRef} className="text absolute">
        CREATIVE • DESIGN • MOTION • DEVELOPMENT • CREATIVE • DESIGN • MOTION • {'\u00A0'}
      </div>
    </div>
  )
}

export default Ring
