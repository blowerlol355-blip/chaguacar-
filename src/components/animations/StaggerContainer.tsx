"use client"

import React from "react"
import { motion, HTMLMotionProps } from "framer-motion"
import { staggerContainer, staggerItem } from "@/lib/animations"
import { cn } from "@/lib/utils"

interface StaggerContainerProps extends HTMLMotionProps<"div"> {
  stagger?: number
  delayChildren?: number
  className?: string
  once?: boolean
}

export function StaggerContainer({
  children,
  stagger = 0.1,
  delayChildren = 0.1,
  className,
  once = true,
  ...props
}: StaggerContainerProps) {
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
          transition: { staggerChildren: stagger, delayChildren }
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
          variants: staggerItem,
          style: { ...((child.props.style as React.CSSProperties) || {}), opacity: 0 }
        })
      )}
    </motion.div>
  )
}

interface StaggerItemProps extends HTMLMotionProps<"div"> {
  delay?: number
  className?: string
}

export function StaggerItem({
  children,
  delay = 0,
  className,
  ...props
}: StaggerItemProps) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: (i: number) => ({
          opacity: 1,
          y: 0,
          transition: { 
            duration: 0.5, 
            ease: [0.25, 0.46, 0.45, 0.94],
            delay: delay + (i * 0.1)
          }
        })
      }}
      className={cn(className)}
      {...props}
    >
      {children}
    </motion.div>
  )
}

export function FloatingElement({ children, className, ...props }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div
      animate={{ y: [0, -10, 0] }}
      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      className={cn(className)}
      {...props}
    >
      {children}
    </motion.div>
  )
}

export function PulseGlow({ children, className, ...props }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div
      animate={{
        boxShadow: [
          "0 0 20px rgba(59, 130, 246, 0.3)",
          "0 0 40px rgba(59, 130, 246, 0.5)",
          "0 0 20px rgba(59, 130, 246, 0.3)"
        ]
      }}
      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      className={cn(className)}
      {...props}
    >
      {children}
    </motion.div>
  )
}