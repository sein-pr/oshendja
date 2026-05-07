"use client"

import { motion } from "framer-motion"

export function FloatingElements() {
  const elements = [
    { size: 60, x: "5%", y: "15%", delay: 0, color: "#2a9d8f" },
    { size: 40, x: "85%", y: "10%", delay: 0.5, color: "#1e3a5f" },
    { size: 50, x: "90%", y: "60%", delay: 1, color: "#38b2ac" },
    { size: 35, x: "10%", y: "70%", delay: 1.5, color: "#e0e7ed" },
    { size: 45, x: "75%", y: "85%", delay: 2, color: "#2a9d8f" },
    { size: 30, x: "20%", y: "40%", delay: 2.5, color: "#1e3a5f" },
  ]

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
      {elements.map((el, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ 
            opacity: 0.15, 
            scale: 1,
            y: [0, -20, 0],
            rotate: [0, 5, -5, 0]
          }}
          transition={{
            opacity: { delay: el.delay, duration: 0.5 },
            scale: { delay: el.delay, duration: 0.5 },
            y: { delay: el.delay, duration: 4, repeat: Infinity, ease: "easeInOut" },
            rotate: { delay: el.delay, duration: 6, repeat: Infinity, ease: "easeInOut" }
          }}
          style={{
            position: "absolute",
            left: el.x,
            top: el.y,
            width: el.size,
            height: el.size,
          }}
          className="rounded-2xl rotate-45"
        >
          <div
            className="w-full h-full rounded-2xl"
            style={{ backgroundColor: el.color }}
          />
        </motion.div>
      ))}

      {/* Gradient orbs */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-1/4 -left-32 w-64 h-64 rounded-full bg-gradient-to-br from-[#2a9d8f]/30 to-transparent blur-3xl"
      />
      <motion.div
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
        className="absolute bottom-1/4 -right-32 w-96 h-96 rounded-full bg-gradient-to-bl from-[#1e3a5f]/20 to-transparent blur-3xl"
      />
    </div>
  )
}
