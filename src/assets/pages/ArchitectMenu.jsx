import { 
    IconBrandBehance, 
    IconBrandInstagram, 
    IconBrandLinkedin, 
    IconBrandYoutube, 
    IconBrandVimeo,
    IconBrandTiktok
} from '@tabler/icons-react';

import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { CustomEase } from 'gsap/CustomEase';
import { useRef, useState } from 'react';
import logo from '../icons/architect-logo.svg'
import bgImage from '../images/hero-architect.png'

gsap.registerPlugin(useGSAP, CustomEase)

CustomEase.create('menu', '0.9, 0, 0.1, 1')

const ArchitectMenu = () => {
    const mainLinks = [
        {id: 1, text: 'ARCHITECTURE', href: '/'},
        {id: 2, text: 'INSTALLATIONS', href: '/'},
        {id: 3, text: 'SCENOGRAPHY', href: '/'},
    ]

    const secondaryLinks = [
        {id: 1, text:'Projects', href: '/'},
        {id: 2, text:'Exhibitions', href: '/'},
        {id: 3, text:'Studio', href: '/'},
        {id: 4, text:'Contact', href: '/'},
    ]

    const socialLinks = [
        {id: 1, alt: 'Behance', icon: <IconBrandBehance size={30} stroke={1.5} />, href: '/'},
        {id: 2, alt: 'Instagram', icon: <IconBrandInstagram size={30} stroke={1.5} />, href: '/'},
        {id: 3, alt: 'Linkedin', icon: <IconBrandLinkedin size={30} stroke={1.5} />, href: '/'},
        {id: 4, alt: 'YouTube', icon: <IconBrandYoutube size={30} stroke={1.5} />, href: '/'},
        {id: 5, alt: 'Vimeo', icon: <IconBrandVimeo size={30} stroke={1.5} />, href: '/'},
        {id: 6, alt: 'TikTok', icon: <IconBrandTiktok size={30} stroke={1.5} />, href: '/'},
    ]

    const [mainLinksHover, setMainLinksHover] = useState(false)
    const [mainLinkActive, setMainLinkActive] = useState(null)
    
    const [secondaryLinksHover, setSecondaryLinksHover] = useState(false)
    const [secondaryLinkActive, setSecondaryLinkActive] = useState(null)

    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const containerRef = useRef(null)
    const tl = useRef(null)

    useGSAP(() => {
      tl.current = gsap.timeline({ paused: true })

      .fromTo(
        '.bg', 
        { clipPath: 'inset(0% 0% 100% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 0.5,
          ease: 'menu',
        }
      )

      .from('.main-link-item', {
        yPercent: 80,
        rotation: 7,
        ease: 'power3.out', 
        duration: 0.7,
        stagger: 0.1
      }, '<')
      
      .from('.secondary-link-item', {
        yPercent: 70,
        rotation: 3,
        ease: 'power3.out', 
        duration: 0.8,
        stagger: 0.03
      }, '<')
    }, { scope: containerRef })

    const toggleMenu = () => {
      if (!tl.current) return;
      isMenuOpen ? tl.current.reverse() : tl.current.play();
      setIsMenuOpen((prev) => !prev)
    }
    


  return (
    <div ref={containerRef} className='relative min-h-screen w-full bg-cover bg-center bg-no-repeat' style={{backgroundImage: `url(${bgImage})`}}>
       <nav className={`fixed left-0 top-0 w-full text-lg uppercase font-[Inter] font-medium tracking-[-0.03em] z-50 px-5 py-7 transition-colors duration-1000 ${isMenuOpen? 'text-[#F2EFE9]/80' : 'text-[#12354E]'}`}>
        <ul className='flex justify-between items-center list-none'>
            <li><a href='/'>ARCHIVE</a></li>
            <li className='text-start'><a href='/'>INQUIRIES</a></li>
            <li className={`flex justify-center font-[Antonio] text-2xl tracking-wide`}>
                <a href='/'>
                KINETA
                    {/*<img src={logo} alt='Home' className='w-9 h-auto'/>*/}
                </a>
            </li>
            <li className='text-center'>EN / <span className='opacity-50'>RU</span></li>
            <li>
              <button aria-expanded={isMenuOpen} onClick={toggleMenu} className={`w-15 cursor-pointer text-end text-xl uppercase font-[Inter] font-normal hover:opacity-50 transition-colors duration-1000 ${isMenuOpen? 'text-[#F2EFE9]/80' : 'text-[#12354E]'}`}>{isMenuOpen? 'Close' : "Menu"}</button>
            </li>
        </ul>  
      </nav>
    <div className="bg fixed inset-0 z-40 px-5 bg-[#12354E]" inert={!isMenuOpen}>

        <div className='w-full h-full flex items-center self-center'>
          <div className='w-full grid grid-cols-[1fr_4fr_2fr] gap-5'>
            <div className='text-xl text-[#8EA4B5] tracking-tighter mt-4 self-start'>Disciplines</div>
            <ul className='block text-[#F2EFE9] font-[Antonio] self-start w-fit'
                onMouseEnter={() => setMainLinksHover(true)}
                onMouseLeave={() => setMainLinksHover(false)}>
                  {mainLinks.map((link, index) => (
                    <li key={link.id} className='w-fit overflow-hidden p-[0.3em] m-[-0.3em]'
                       onMouseEnter={() => setMainLinkActive(index)}
                       onMouseLeave={() => setMainLinkActive(null)}>
                         <a href={link.href} className='flex items-end gap-5 text-xl'>{link.id}.
                            <span className={`main-link-item block font-bold text-[clamp(3rem,8vw,150px)] tracking-tighter leading-none transition-opacity duration-300 ${mainLinkActive !== index && mainLinksHover ? 'opacity-60' : ''}`}>{link.text}</span>
                         </a>
                    </li>
                  ))}
            </ul>
            <div className='self-center'>
              <ul className='w-fit flex flex-col gap-2'
                    onMouseEnter={() => setSecondaryLinksHover(true)}
                    onMouseLeave={() => setSecondaryLinksHover(false)}>
                {secondaryLinks.map((link, index) => (
                    <li key={link.id} className={`font-[Antonio] p-[0.1em] m-[-0.1em] font-bold text-6xl text-[#F2EFE9] leading-none w-fit overflow-hidden transition-opacity duration-500 ${secondaryLinkActive !== index && secondaryLinksHover ? 'opacity-60' : ''}`}
                      onMouseEnter={() => setSecondaryLinkActive(index)}
                      onMouseLeave={() => setSecondaryLinkActive(null)}>
                        <a href={link.href} className='secondary-link-item block'>
                            {link.text}
                        </a>
                    </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
            {/*<div className='flex justify-end w-full'>
                <div className='min-w-[24%] self-start'>
                  <ul className='grid grid-cols-3 gap-3 max-w-35'>

                     {socialLinks.map((link) => (
                      <li key={link.id}>
                        <a href={link.href} aria-label={link.alt} className='text-[#F2EFE9]/80'>
                          {link.icon}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
            </div>*/}
    </div>
    </div>
  )
}

export default ArchitectMenu
