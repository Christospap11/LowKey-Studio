import React, { useEffect, useRef, useState } from 'react'
import './CustomCursor.css'

const TRAIL_LENGTH = 12

const CustomCursor = () => {
    const ringRef = useRef(null)
    const trailRefs = useRef([])
    const mouse = useRef({ x: -200, y: -200 })
    const trail = useRef(Array.from({ length: TRAIL_LENGTH }, () => ({ x: -200, y: -200 })))
    const rafId = useRef(null)
    const [clicking, setClicking] = useState(false)
    const [hovering, setHovering] = useState(false)

    useEffect(() => {
        const onMove = (e) => {
            mouse.current = { x: e.clientX, y: e.clientY }
        }
        const onDown = () => setClicking(true)
        const onUp = () => setClicking(false)
        const onOver = (e) => {
            if (e.target.closest('a, button, input, select, textarea, [role="button"]')) {
                setHovering(true)
            }
        }
        const onOut = (e) => {
            if (e.target.closest('a, button, input, select, textarea, [role="button"]')) {
                setHovering(false)
            }
        }

        window.addEventListener('mousemove', onMove, { passive: true })
        window.addEventListener('mousedown', onDown)
        window.addEventListener('mouseup', onUp)
        window.addEventListener('mouseover', onOver)
        window.addEventListener('mouseout', onOut)

        const animate = () => {
            const { x, y } = mouse.current

            // Ring snaps directly to mouse — always perfectly centered
            if (ringRef.current) {
                ringRef.current.style.transform =
                    `translate(${x}px, ${y}px) translate(-50%, -50%)`
            }

            // Shift trail: each dot moves to the previous dot's position
            for (let i = TRAIL_LENGTH - 1; i > 0; i--) {
                trail.current[i] = { ...trail.current[i - 1] }
            }
            // The first trail dot follows the ring (current mouse position)
            trail.current[0] = { x, y }

            trailRefs.current.forEach((el, i) => {
                if (!el) return
                const { x: tx, y: ty } = trail.current[i]
                const progress = i / TRAIL_LENGTH
                const opacity = (1 - progress) * 0.5
                const scale = 1 - progress * 0.8
                el.style.transform =
                    `translate(${tx}px, ${ty}px) translate(-50%, -50%) scale(${scale})`
                el.style.opacity = opacity
            })

            rafId.current = requestAnimationFrame(animate)
        }

        rafId.current = requestAnimationFrame(animate)

        return () => {
            window.removeEventListener('mousemove', onMove)
            window.removeEventListener('mousedown', onDown)
            window.removeEventListener('mouseup', onUp)
            window.removeEventListener('mouseover', onOver)
            window.removeEventListener('mouseout', onOut)
            cancelAnimationFrame(rafId.current)
        }
    }, [])

    return (
        <>
            {Array.from({ length: TRAIL_LENGTH }).map((_, i) => (
                <div
                    key={i}
                    className="cursor-trail"
                    ref={el => trailRefs.current[i] = el}
                />
            ))}

            <div
                ref={ringRef}
                className={`cursor-ring ${clicking ? 'clicking' : ''} ${hovering ? 'hovering' : ''}`}
            />
        </>
    )
}

export default CustomCursor
