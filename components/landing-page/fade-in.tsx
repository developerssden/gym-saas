"use client"

import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

interface FadeInProps {
    children: React.ReactNode
    className?: string
    delay?: number
    direction?: "up" | "down" | "left" | "right"
}

const directionOffset = {
    up: { x: "0px", y: "40px" },
    down: { x: "0px", y: "-40px" },
    left: { x: "40px", y: "0px" },
    right: { x: "-40px", y: "0px" },
}

/**
 * Fades its children in when they scroll into view. Uses a CSS transition and
 * an IntersectionObserver instead of an animation library, so the landing page
 * ships less JavaScript. Only for content below the fold: above-the-fold
 * content should use the `landing-rise` CSS class, which needs no JS.
 */
export function FadeIn({ children, className, delay = 0, direction = "up" }: FadeInProps) {
    const ref = useRef<HTMLDivElement>(null)
    const [visible, setVisible] = useState(false)

    useEffect(() => {
        const node = ref.current
        if (!node) return
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true)
                    observer.disconnect()
                }
            },
            { rootMargin: "0px 0px -50px 0px" },
        )
        observer.observe(node)
        return () => observer.disconnect()
    }, [])

    const offset = directionOffset[direction]

    return (
        <div
            ref={ref}
            data-visible={visible}
            className={cn("landing-reveal", className)}
            style={
                {
                    "--reveal-x": offset.x,
                    "--reveal-y": offset.y,
                    transitionDelay: `${delay}s`,
                } as React.CSSProperties
            }
        >
            {children}
        </div>
    )
}
