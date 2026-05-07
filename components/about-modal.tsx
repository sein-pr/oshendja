"use client"

import { motion, AnimatePresence } from "framer-motion"
import { X, GraduationCap, Target, Heart, Code, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

interface AboutModalProps {
  isOpen: boolean
  onClose: () => void
}

export function AboutModal({ isOpen, onClose }: AboutModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
          />
          
          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", bounce: 0.3 }}
            className="fixed inset-4 md:inset-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:max-w-lg md:w-full z-50 overflow-hidden"
          >
            <div className="glass rounded-3xl border border-white/20 shadow-2xl max-h-full overflow-y-auto no-scrollbar">
              {/* Header */}
              <div className="relative bg-gradient-to-r from-[#2a9d8f] to-[#1e3a5f] p-6 md:p-8">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={onClose}
                  className="absolute top-4 right-4 text-white/80 hover:text-white hover:bg-white/20 rounded-xl"
                >
                  <X className="w-5 h-5" />
                </Button>
                
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.1 }}
                  className="text-center"
                >
                  <div className="flex justify-center mb-4">
                    <div className="flex -space-x-1">
                      <motion.div
                        animate={{ rotate: [0, 5, -5, 0] }}
                        transition={{ duration: 3, repeat: Infinity }}
                        className="w-5 h-5 rounded-md rotate-45 bg-white/30"
                      />
                      <motion.div
                        animate={{ rotate: [0, -5, 5, 0] }}
                        transition={{ duration: 3, repeat: Infinity, delay: 0.2 }}
                        className="w-5 h-5 rounded-md rotate-45 bg-white/50"
                      />
                      <motion.div
                        animate={{ rotate: [0, 5, -5, 0] }}
                        transition={{ duration: 3, repeat: Infinity, delay: 0.4 }}
                        className="w-5 h-5 rounded-md rotate-45 bg-white/70"
                      />
                      <motion.div
                        animate={{ rotate: [0, -5, 5, 0] }}
                        transition={{ duration: 3, repeat: Infinity, delay: 0.6 }}
                        className="w-5 h-5 rounded-md rotate-45 bg-white"
                      />
                    </div>
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold text-white mb-1">Oshendja</h2>
                  <p className="text-white/80 text-sm">Giving change with confidence</p>
                </motion.div>
              </div>

              {/* Content */}
              <div className="p-6 md:p-8 space-y-6">
                {/* Mission */}
                <motion.div
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="flex gap-4"
                >
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#2a9d8f]/10 to-[#1e3a5f]/10 flex items-center justify-center shrink-0">
                    <Target className="w-6 h-6 text-[#2a9d8f]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#1e3a5f] mb-1">Our Mission</h3>
                    <p className="text-sm text-[#64748b] leading-relaxed">
                      To help students in grades 1-7 master the essential skill of calculating change using Namibian currency through an engaging, interactive experience.
                    </p>
                  </div>
                </motion.div>

                {/* How it works */}
                <motion.div
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="flex gap-4"
                >
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#2a9d8f]/10 to-[#1e3a5f]/10 flex items-center justify-center shrink-0">
                    <Sparkles className="w-6 h-6 text-[#2a9d8f]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#1e3a5f] mb-1">How It Works</h3>
                    <p className="text-sm text-[#64748b] leading-relaxed">
                      Enter the amount owed and amount paid. Oshendja instantly calculates the change and shows you exactly which notes and coins to give back - N$200, N$100, N$50, N$20, N$10, N$5, 50c, 10c, and 5c.
                    </p>
                  </div>
                </motion.div>

                {/* For Students */}
                <motion.div
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="flex gap-4"
                >
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#2a9d8f]/10 to-[#1e3a5f]/10 flex items-center justify-center shrink-0">
                    <GraduationCap className="w-6 h-6 text-[#2a9d8f]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#1e3a5f] mb-1">For Students</h3>
                    <p className="text-sm text-[#64748b] leading-relaxed">
                      Perfect for learners in grades 1-7 who want to practice and verify their change calculations. Build confidence in handling money!
                    </p>
                  </div>
                </motion.div>

                {/* Developer Section */}
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="pt-4 border-t border-[#e0e7ed]"
                >
                  <div className="flex items-center gap-4">
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className="relative"
                    >
                      <div className="w-16 h-16 rounded-2xl overflow-hidden ring-4 ring-[#2a9d8f]/20 shadow-lg">
                        <Image
                          src="/images/developer.jpg"
                          alt="Tomas Moses"
                          width={64}
                          height={64}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <motion.div
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="absolute -bottom-1 -right-1 w-7 h-7 bg-gradient-to-br from-[#2a9d8f] to-[#1e3a5f] rounded-full flex items-center justify-center"
                      >
                        <Code className="w-3.5 h-3.5 text-white" />
                      </motion.div>
                    </motion.div>
                    <div>
                      <p className="text-sm text-[#64748b]">Developed with</p>
                      <div className="flex items-center gap-1.5">
                        <motion.div
                          animate={{ scale: [1, 1.3, 1] }}
                          transition={{ duration: 1, repeat: Infinity }}
                        >
                          <Heart className="w-4 h-4 text-red-500 fill-red-500" />
                        </motion.div>
                        <span className="text-sm text-[#64748b]">by</span>
                        <span className="font-bold text-[#1e3a5f]">Tomas Moses</span>
                      </div>
                      <p className="text-xs text-[#94a3b8] mt-0.5">Namibia 🇳🇦</p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
