"use client"

import React from "react"
import { motion } from "framer-motion"
import { Settings } from "lucide-react"
import { iconBounce } from "@/lib/animations"
import { cn } from "@/lib/utils"

export function RotatingGear({ className, size = 64 }: { className?: string; size?: number }) {
  return (
    <Settings
      className={cn("animate-spin-slow", className)}
      style={{ width: size, height: size }}
    />
  )
}

export function WrenchTighten({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <motion.div
      initial="initial"
      whileHover="hover"
      variants={iconBounce}
      className={cn("inline-flex", className)}
    >
      {children}
    </motion.div>
  )
}

export function DriveInReveal({
  children,
  delay = 0,
  className,
  once = true,
}: {
  children: React.ReactNode
  delay?: number
  className?: string
  once?: boolean
}) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, x: -60, rotate: -6 },
        visible: {
          opacity: 1,
          x: 0,
          rotate: 0,
          transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94], delay },
        },
      }}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: "-50px" }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  )
}
