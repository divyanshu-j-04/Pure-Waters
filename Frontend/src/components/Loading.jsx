import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import React from 'react'
import { useRef } from 'react'
import { useLocation } from 'react-router-dom'

const Loading = ({children}) => {

    const stairRef = useRef(null)
    const childRef = useRef(null)
    const currentPath = useLocation().pathname
    

    useGSAP(() => {
        const tl = gsap.timeline()

        // Reset child state before starting animation on new route
        gsap.set(childRef.current, { opacity: 0, display: "none" })

        tl.to(stairRef.current, {
            display: "flex",
            opacity: 1
        })
        tl.fromTo(".stair", 
            { y: "-100%" },
            {
                y: "0%",
                stagger: {
                    amount: -0.2
                }
            }
        )
        tl.to(childRef.current, {
            delay: 0.1,
            opacity: 1,
            display: "block",
            duration: 0.1,
            ease: "power3.out"
        })
        tl.to(".stair", {
            y: "100%",
            stagger: {
                amount: -0.2
            }
        })
        tl.to(stairRef.current, {
            opacity: 0,
            display: "none",
            y: "0%"
        })
    }, [currentPath])

    return (
    <div>
        <div ref={stairRef} className='fixed h-screen w-full z-[999] hidden opacity-0'>
            <div className='stair h-screen w-1/5 bg-black'></div>
            <div className='stair h-screen w-1/5 bg-black'></div>
            <div className='stair h-screen w-1/5 bg-black'></div>
            <div className='stair h-screen w-1/5 bg-black'></div>
            <div className='stair h-screen w-1/5 bg-black'></div>
        </div>
        <div ref={childRef} className='hidden opacity-0'>
            {children}
        </div>
    </div>
  )
}

export default Loading