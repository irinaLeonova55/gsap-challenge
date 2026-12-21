import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";

gsap.registerPlugin(useGSAP);

const PaperHarfs = () => {
  const containerRef = useRef(null);
  const hoverRef = useRef(null); // неподвижная зона по размеру слова: только она реагирует на мышь
  const wrapperRef = useRef(null);
  const srcRef = useRef(null);
  const topRef = useRef(null);

  useGSAP(
    (context, contextSafe) => {
      const srcText = srcRef.current;
      const topText = topRef.current;
      const wrapper = wrapperRef.current;
      const hoverZone = hoverRef.current;

      if (!srcText || !topText || !wrapper || !hoverZone) return;

      // Положение волны в покое, когда курсор не над словом. 0 = ни одна полоска не поднята,
      // светлое слово лежит ровно поверх тёмного. (0.4 давало бы «горб» посередине.)
      const REST_PROGRESS = 0;

      // Размеры эффекта (подъём, блюр, клик) заданы для шрифта 390px.
      // На другом экране размер шрифта другой, поэтому всё умножаем на k = текущий шрифт / 390.
      const BASE_FONT = 390;
      const LIFT = 50; // подъём полоски волны
      const PRESS_LIFT = 25; // подъём верхнего слоя при нажатии
      const BLUR = 8; // блюр нижнего слоя
      let k = 1;

      let waveTl;
      let introTl;
      let firstBuild = true;
      let isPressed = false;
      let resizeTimer;

      const buildSlice = () => {
        // offsetWidth/offsetHeight не зависят от transform (scale, blur и т.д.)
        const width = srcText.offsetWidth;
        const height = srcText.offsetHeight;
        if (width === 0) return;

        k = parseFloat(getComputedStyle(srcText).fontSize) / BASE_FONT;
        gsap.set(srcText, { filter: `blur(${BLUR * k}px)` }); // блюр задаём здесь, а не классом, чтобы он масштабировался

        if (waveTl) waveTl.kill();
        if (introTl) introTl.kill();
        topText.innerHTML = "";

        const word = srcText.textContent; // слово берём из нижнего слоя, чтобы слои не разошлись
        const step = 2;
        // tracking-[-0.09em] отрицательный: последняя буква выступает за правый край блока,
        // поэтому режем с запасом на величину letter-spacing, иначе справа останется тёмная кромка
        const overhang = Math.abs(parseFloat(getComputedStyle(srcText).letterSpacing)) || 0;
        const count = Math.ceil((width + overhang) / step);
        const fragment = document.createDocumentFragment();

        for (let i = 0; i <= count; i++) {
          const div = document.createElement("div");

          // Статичные стили задаём напрямую через div.style, а не через gsap.set:
          // пока div лежит в DocumentFragment (вне страницы), GSAP не может прочитать
          // его computed-стили и молча пропускает некоторые свойства, например textIndent.
          Object.assign(div.style, {
            position: "absolute", // полоски лежат друг на друге, а не столбиком
            top: "0px",
            left: "0px", // отсчёт от topRef (он сам absolute, значит является опорой)
            width: `${step + 1}px`,
            height: `${height}px`,
            textIndent: `${-i * step}px`, // сдвигаем текст влево, чтобы полоска показывала «свой» кусок слова
            color: "#FFEFAE",
            overflow: "hidden",
            whiteSpace: "nowrap",
            userSelect: "none",
          });
          div.textContent = word;

          // позицию по x отдаём GSAP, чтобы его кэш трансформаций был в порядке
          gsap.set(div, { x: i * step });

          fragment.appendChild(div);
        }

        topText.appendChild(fragment);

        waveTl = gsap
          .timeline({
            paused: true,
            defaults: {
              duration: 0.4,
              ease: "power3.inOut",
              yoyoEase: "sine.inOut",
            },
          })
          .to(topText.children, {
            y: `-=${LIFT * k}`,
            stagger: {
              amount: 1.3,
              yoyo: true,
              repeat: 1,
              ease: "none",
            },
          });

        if (firstBuild) {
          // интро играем только один раз, а не при каждом ресайзе
          firstBuild = false;
          // горб пробегает по слову слева направо и уходит за правый край: слово становится ровным
          introTl = gsap.fromTo(
            waveTl,
            { progress: 0 },
            { duration: 2.2, progress: 1, ease: "power2.inOut" }
          );
        } else {
          waveTl.progress(REST_PROGRESS);
        }
      };

      // ResizeObserver сработает сразу при observe и потом при смене размера
      // (в том числе когда загрузится шрифт), поэтому отдельный fonts.ready не нужен
      let observed = false;
      const resizeObserver = new ResizeObserver(() => {
        if (!observed) {
          observed = true;
          buildSlice();
          return;
        }
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(buildSlice, 120);
      });
      resizeObserver.observe(srcText);

      // Все события теперь слушает не window, а только зона слова (hoverZone).
      const handlePointerMove = contextSafe((e) => {
        if (!waveTl) return;
        // позиция курсора внутри слова: 0 у левого края, 1 у правого
        // (зона неподвижна, двигается только .wrapper внутри неё, поэтому цифры стабильны)
        const rect = hoverZone.getBoundingClientRect();
        const xp = gsap.utils.clamp(0, 1, (e.clientX - rect.left) / rect.width);
        gsap.to(waveTl, { progress: xp, overwrite: true });
      });

      const handlePointerDown = contextSafe(() => {
        isPressed = true;
        gsap
          .timeline({ defaults: { duration: 0.2, overwrite: "auto" } })
          .to(topText, { y: -PRESS_LIFT * k })
          .to(
            srcText,
            {
              filter: `blur(${BLUR * k}px)`,
              opacity: 0.85,
              scale: 0.96,
              transformOrigin: "center center",
            },
            0
          );
      });

      const handlePointerUp = contextSafe(() => {
        if (!isPressed) return; // отпустили не после нажатия на слове: ничего не делаем
        isPressed = false;
        gsap
          .timeline({ defaults: { ease: "bounce.out", duration: 0.5 } })
          .to(topText, { y: 0 })
          .to(
            srcText,
            {
              filter: `blur(${BLUR * k}px)`,
              opacity: 1,
              scale: 1,
            },
            0
          );
      });

      // Курсор ушёл со слова: волна уходит за край слова, слово становится ровным,
      // а сдвиг от параллакса возвращается в ноль.
      // Если в этот момент кнопка была зажата, заодно «отпускаем» слово.
      const handlePointerLeave = contextSafe(() => {
        if (waveTl) {
          // положения 0 и 1 одинаково «ровные» (ни одна полоска не поднята),
          // поэтому волна уходит к ближайшему краю, а не пробегает всё слово
          const nearestFlat = waveTl.progress() > 0.5 ? 1 : 0;
          gsap.to(waveTl, {
            progress: nearestFlat,
            duration: 1.2,
            ease: "power3.out",
            overwrite: true,
          });
        }
        gsap.to(wrapper, { x: 0, y: 0, duration: 0.6, ease: "power2.out", overwrite: "auto" });
        handlePointerUp();
      });

      hoverZone.addEventListener("pointermove", handlePointerMove);
      hoverZone.addEventListener("pointerdown", handlePointerDown);
      hoverZone.addEventListener("pointerup", handlePointerUp);
      hoverZone.addEventListener("pointercancel", handlePointerUp);
      hoverZone.addEventListener("pointerleave", handlePointerLeave);

      return () => {
        resizeObserver.disconnect();
        clearTimeout(resizeTimer);
        hoverZone.removeEventListener("pointermove", handlePointerMove);
        hoverZone.removeEventListener("pointerdown", handlePointerDown);
        hoverZone.removeEventListener("pointerup", handlePointerUp);
        hoverZone.removeEventListener("pointercancel", handlePointerUp);
        hoverZone.removeEventListener("pointerleave", handlePointerLeave);
        if (waveTl) waveTl.kill();
        if (introTl) introTl.kill();
      };
    },
    { scope: containerRef }
  );

  return (
    <div
      ref={containerRef}
      className="flex flex-col justify-between items-stretch gap-10 w-full lg:min-h-svh bg-[#42533E] font-[Inter] p-5 overflow-clip"
    >
      <div className="w-full">
        <div className="w-full">
          <h2 className="max-w-170 text-4xl sm:text-5xl lg:text-7xl tracking-[-0.02em] leading-[110%] font-medium text-[#FFEFAE]">
            Scents bottled from&nbsp;quiet places.
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-[3fr_1fr] w-full mt-7">
          <div className="flex justify-start items-start flex-col md:flex-row gap-3 sm:gap-5">
            <a
              href="/"
              className="flex flex-1 sm:flex-none justify-center items-center text-xs py-4 sm:py-5 w-50 rounded-full border border-[#FFEFAE] text-[#FFEFAE]"
            >
              FIND YOUR SCENT
            </a>
            <a
              href="/"
              className="flex flex-1 sm:flex-none justify-center items-center text-xs py-4 sm:py-5 w-50 rounded-full border border-[#FFEFAE] text-[#FFEFAE]"
            >
              PRESS & TRADE @
            </a>
          </div>

          <ul className="flex flex-col flex-wrap gap-x-6 text-xl md:text-2xl tracking-[-0.01em] text-[#FFEFAE] font-normal">
            <li>
              <a href="/">Instagram</a>
            </li>
            <li>
              <a href="/">Are.na</a>
            </li>
            <li>
              <a href="/">Behance</a>
            </li>
          </ul>
        </div>
      </div>

      {/* @container: размер слова считается от ширины этого блока (единицы cqw) */}
      <div className="@container w-full">
        {/* зона наведения: w-fit делает её ровно по ширине слова, сама она не двигается.
            touch-pan-y: на телефоне вертикальный жест скроллит страницу, а горизонтальный двигает волну */}
        <div ref={hoverRef} className="w-fit touch-pan-y">
          {/* wrapper = общая система координат для обоих слоёв (он двигается при параллаксе).
              pointer-events-none: мышь «проходит сквозь» слои и попадает ровно в прямоугольник зоны.
              Без этого область попадания у текста выше и ниже строки, и реакция шла бы за пределами слова */}
          <div ref={wrapperRef} className="wrapper relative z-0 pointer-events-none -ml-[0.06em] text-[23cqw]">
            {/* нижний слой: в потоке, задаёт размер wrapper */}
            <div
              ref={srcRef}
              className="src-text text-[#273324] font-bold uppercase tracking-[-0.09em] leading-none z-1"
            >
              Lichence
            </div>

            {/* верхний слой: пустой, растянут на весь wrapper, полоски JS добавит сам */}
            <div
              ref={topRef}
              aria-hidden="true"
              className="top-text absolute inset-0 z-20 pointer-events-none text-[#FFEFAE] font-bold uppercase tracking-[-0.09em] leading-none"
            />
          </div>
        </div>
        <div className="w-full grid grid-cols-1 gap-1 lg:grid-cols-[1fr_2fr_1fr] text-[#FFEFAE] text-sm lg:text-base font-normal">
          <span className="block text-start">©2026 — Lichence Olfactory</span>
          <span className="lg:text-center">Small-Batch Botanical Fragrances</span>
          <span className="text-start">Copenhagen — Tokyo</span>
        </div>
      </div>
    </div>
  );
};

export default PaperHarfs;