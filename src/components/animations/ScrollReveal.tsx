"use client"

import React from "react"
import { motion, HTMLMotionProps } from "framer-motion"
import { scrollReveal, getScrollRevealVariants } from "@/lib/animations"
import { cn } from "@/lib/utils"

interface ScrollRevealProps extends HTMLMotionProps<"div"> {
  direction?: "up" | "down" | "left" | "right"
  delay?: number
  className?: string
  once?: boolean
}

export function ScrollReveal({
  children,
  direction = "up",
  delay = 0,
  className,
  once = true,
  style,
  ...props
}: ScrollRevealProps) {
  return (
    <motion.div
      variants={getScrollRevealVariants(direction, delay)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: "-50px" }}
      className={cn(className)}
      style={style}
      {...props}
    >
      {children}
    </motion.div>
  )
}

export function ScrollRevealText({
  children,
  delay = 0,
  className,
  once = true,
  ...props
}: Omit<ScrollRevealProps, "direction">) {
  return (
    <motion.div
      variants={scrollReveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: "-50px" }}
      className={cn(className)}
      style={{ ...props.style, transitionDelay: `${delay}s` }}
      {...props}
    >
      {children}
    </motion.div>
  )
}

export function ScrollRevealStagger({
  children,
  delay = 0,
  stagger = 0.1,
  className,
  once = true,
  direction = "up",
  ...props
}: ScrollRevealProps & { stagger?: number }) {
  const childrenArray = Array.isArray(children) ? children : [children]
  const validChildren = childrenArray.filter(
    (child): child is React.ReactElement<any> => React.isValidElement(child)
  )

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: { staggerChildren: stagger, delayChildren: delay }
        }
      }}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: "-50px" }}
      className={cn(className)}
      {...props}
    >
      {validChildren.map((child, index) => 
        React.cloneElement(child, { 
          variants: getScrollRevealVariants(direction, index * stagger),
          style: { ...((child.props.style as React.CSSProperties) || {}), opacity: 0 }
        })
      )}
    </motion.div>
  )
}