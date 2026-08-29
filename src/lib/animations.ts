import { Variants } from "framer-motion"

export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }
  }
}

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.5, ease: "easeOut" }
  }
}

export const slideInLeft: Variants = {
  hidden: { opacity: 0, x: -50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }
  }
}

export const slideInRight: Variants = {
  hidden: { opacity: 0, x: 50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }
  }
}

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }
  }
}

export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1
    }
  }
}

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }
  }
}

export const textReveal: Variants = {
  hidden: { opacity: 0, y: 100 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }
  }
}

export const floatingAnimation: Variants = {
  animate: {
    y: [0, -10, 0],
    transition: { duration: 3, repeat: Infinity, ease: "easeInOut" }
  }
}

export const pulseGlow: Variants = {
  animate: {
    boxShadow: [
      "0 0 20px rgba(59, 130, 246, 0.3)",
      "0 0 40px rgba(59, 130, 246, 0.5)",
      "0 0 20px rgba(59, 130, 246, 0.3)"
    ],
    transition: { duration: 2, repeat: Infinity, ease: "easeInOut" }
  }
}

export const scrollReveal: Variants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }
  }
}

export const cardHover: Variants = {
  initial: { y: 0, boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)" },
  hover: {
    y: -8,
    boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
    transition: { duration: 0.3, ease: "easeOut" }
  }
}

export const buttonHover: Variants = {
  initial: { scale: 1 },
  hover: { scale: 1.02, transition: { duration: 0.2 } },
  tap: { scale: 0.98, transition: { duration: 0.1 } }
}

export const iconBounce: Variants = {
  initial: { rotate: 0 },
  hover: {
    rotate: [0, -10, 10, -10, 0],
    transition: { duration: 0.5, ease: "easeInOut" }
  }
}

export const pageTransition: Variants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.3 } }
}

export const clipPathReveal: Variants = {
  hidden: { 
    opacity: 0, 
    clipPath: "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)" 
  },
  visible: {
    opacity: 1,
    clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
    transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }
  }
}

export const clipPathRevealReverse: Variants = {
  hidden: { 
    opacity: 0, 
    clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)" 
  },
  visible: {
    opacity: 1,
    clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
    transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }
  }
}

export const circleReveal: Variants = {
  hidden: { 
    opacity: 0, 
    clipPath: "circle(0% at 50% 50%)" 
  },
  visible: {
    opacity: 1,
    clipPath: "circle(150% at 50% 50%)",
    transition: { duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }
  }
}

export const parallaxVariants = (speed = 0.5): Variants => ({
  initial: { y: 0 },
  animate: (scrollY: number) => ({
    y: scrollY * speed,
    transition: { duration: 0 }
  })
})

export const magneticHover: Variants = {
  initial: { x: 0, y: 0 },
  hover: { 
    x: 0, 
    y: 0,
    transition: { type: "spring", stiffness: 300, damping: 20 }
  }
}

export const shimmer: Variants = {
  animate: {
    backgroundPosition: ["-200% 0", "200% 0"],
    transition: { duration: 2, repeat: Infinity, ease: "linear" }
  }
}

export const rotateIn: Variants = {
  hidden: { opacity: 0, rotate: -180, scale: 0.5 },
  visible: {
    opacity: 1,
    rotate: 0,
    scale: 1,
    transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }
  }
}

export const slideUpFade: Variants = {
  hidden: { opacity: 0, y: 100 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }
  }
}

export const staggerItemDelay: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { 
      duration: 0.6, 
      ease: [0.25, 0.46, 0.45, 0.94],
      delay: i * 0.08
    }
  })
}

export const textScramble: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 1.5, ease: "easeOut" }
  }
}

export const elasticScale: Variants = {
  initial: { scale: 1 },
  hover: { 
    scale: 1.05,
    transition: { type: "spring", stiffness: 400, damping: 10 }
  },
  tap: { scale: 0.95 }
}

export const gradientShift: Variants = {
  animate: {
    backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
    transition: { duration: 4, repeat: Infinity, ease: "easeInOut" }
  }
}

export const getScrollRevealVariants = (direction: "up" | "down" | "left" | "right" = "up", delay = 0): Variants => {
  const directions = {
    up: { y: 50 },
    down: { y: -50 },
    left: { x: 50 },
    right: { x: -50 }
  }
  
  return {
    hidden: { opacity: 0, ...directions[direction] },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94], delay }
    }
  }
}

export const getClipPathReveal = (direction: "top" | "bottom" | "left" | "right" = "top", delay = 0): Variants => {
  const paths = {
    top: {
      hidden: "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)",
      visible: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)"
    },
    bottom: {
      hidden: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",
      visible: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)"
    },
    left: {
      hidden: "polygon(100% 0%, 100% 0%, 100% 100%, 100% 100%)",
      visible: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)"
    },
    right: {
      hidden: "polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)",
      visible: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)"
    }
  }
  
  return {
    hidden: { opacity: 0, clipPath: paths[direction].hidden },
    visible: {
      opacity: 1,
      clipPath: paths[direction].visible,
      transition: { duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94], delay }
    }
  }
}