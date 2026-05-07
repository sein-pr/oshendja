"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ChangeCalculator } from "@/components/change-calculator"
import { AboutModal } from "@/components/about-modal"
import { FloatingElements } from "@/components/floating-elements"
import { GraduationCap, Sparkles } from "lucide-react"

export default function Home() {
  const [aboutOpen, setAboutOpen] = useState(false)

  return (
    <div className="min-h-screen flex flex-col relative overflow-x-hidden">
      {/* Background */}
      <div className="fixed inset-0 gradient-bg -z-20" />
      <FloatingElements />

      {/* Header */}
      <Header onAboutClick={() => setAboutOpen(true)} />

      {/* Main Content */}
      <main className="flex-1 flex flex-col pt-20 md:pt-24 px-4">
        <div className="max-w-4xl mx-auto w-full py-8 md:py-12">
          {/* Hero Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-8 md:mb-12"
          >
            {/* Badge */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", bounce: 0.5, delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 shadow-lg border border-white/50 mb-6"
            >
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
              >
                <GraduationCap className="w-4 h-4 text-[#2a9d8f]" />
              </motion.div>
              <span className="text-sm font-medium text-[#1e3a5f]">
                For Grades 1-7
              </span>
              <Sparkles className="w-4 h-4 text-[#f59e0b]" />
            </motion.div>

            {/* Title with animated gradient */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-4xl md:text-6xl font-bold mb-4"
            >
              <span className="bg-gradient-to-r from-[#2a9d8f] via-[#38b2ac] to-[#1e3a5f] bg-clip-text text-transparent">
                Master Change
              </span>
              <br />
              <span className="text-[#1e3a5f]">Like a Pro</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-[#64748b] max-w-md mx-auto text-base md:text-lg leading-relaxed"
            >
              Learn to calculate change with{" "}
              <span className="text-[#2a9d8f] font-semibold">Namibian currency</span>.
              Enter amounts and see the exact notes and coins to return!
            </motion.p>

            {/* Animated currency preview */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 }}
              className="flex items-center justify-center gap-2 mt-6"
            >
              {["N$200", "N$100", "N$50", "N$20", "N$10"].map((note, i) => (
                <motion.div
                  key={note}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.6 + i * 0.1 }}
                  whileHover={{ y: -5, scale: 1.1 }}
                  className={`px-2 py-1 rounded-lg text-xs font-bold text-white shadow-md ${
                    i === 0
                      ? "bg-gradient-to-br from-emerald-500 to-emerald-600"
                      : i === 1
                      ? "bg-gradient-to-br from-blue-500 to-blue-600"
                      : i === 2
                      ? "bg-gradient-to-br from-purple-500 to-purple-600"
                      : i === 3
                      ? "bg-gradient-to-br from-orange-500 to-orange-600"
                      : "bg-gradient-to-br from-red-500 to-red-600"
                  }`}
                >
                  {note}
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Calculator */}
          <ChangeCalculator />
        </div>
      </main>

      {/* Footer */}
      <Footer />

      {/* About Modal */}
      <AboutModal isOpen={aboutOpen} onClose={() => setAboutOpen(false)} />
    </div>
  )
}
