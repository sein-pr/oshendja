"use client"

import { motion } from "framer-motion"
import { Heart, Code } from "lucide-react"
import Image from "next/image"

export function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
      className="mt-auto pt-12 pb-8"
    >
      <div className="max-w-4xl mx-auto px-4">
        <div className="glass rounded-3xl p-6 md:p-8 border border-white/20 shadow-xl">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Developer Info */}
            <div className="flex items-center gap-4">
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ type: "spring", bounce: 0.5 }}
                className="relative"
              >
                <div className="w-14 h-14 md:w-16 md:h-16 rounded-2xl overflow-hidden ring-4 ring-[#2a9d8f]/30 shadow-lg">
                  <Image
                    src="/images/developer.jpg"
                    alt="Tomas Moses - Developer"
                    width={64}
                    height={64}
                    className="w-full h-full object-cover"
                  />
                </div>
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute -bottom-1 -right-1 w-6 h-6 bg-gradient-to-br from-[#2a9d8f] to-[#1e3a5f] rounded-full flex items-center justify-center"
                >
                  <Code className="w-3 h-3 text-white" />
                </motion.div>
              </motion.div>
              <div>
                <p className="text-sm text-[#64748b]">Developed with</p>
                <div className="flex items-center gap-1">
                  <motion.div
                    animate={{ scale: [1, 1.3, 1] }}
                    transition={{ duration: 1, repeat: Infinity }}
                  >
                    <Heart className="w-4 h-4 text-red-500 fill-red-500" />
                  </motion.div>
                  <span className="text-sm text-[#64748b]">by</span>
                  <span className="font-semibold text-[#1e3a5f]">Tomas Moses</span>
                </div>
              </div>
            </div>

            {/* Branding */}
            <div className="text-center md:text-right">
              <div className="flex items-center justify-center md:justify-end gap-2 mb-1">
                <div className="flex -space-x-1">
                  <div className="w-3 h-3 rounded-sm rotate-45 bg-[#e0e7ed]" />
                  <div className="w-3 h-3 rounded-sm rotate-45 bg-[#38b2ac]" />
                  <div className="w-3 h-3 rounded-sm rotate-45 bg-[#2a9d8f]" />
                  <div className="w-3 h-3 rounded-sm rotate-45 bg-[#1e3a5f]" />
                </div>
                <span className="font-bold text-[#1e3a5f]">Oshendja</span>
              </div>
              <p className="text-xs text-[#64748b]">
                Helping students learn change since 2026
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.footer>
  )
}
