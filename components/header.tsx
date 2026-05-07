"use client"

import { motion } from "framer-motion"
import { Coins, Info, Menu, X } from "lucide-react"
import { useState } from "react"
import { Button } from "@/components/ui/button"

interface HeaderProps {
  onAboutClick: () => void
}

export function Header({ onAboutClick }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <motion.div
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", bounce: 0.3 }}
        className="glass border-b border-white/20 shadow-lg"
      >
        <div className="max-w-4xl mx-auto px-4 py-3 md:py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <motion.div
              className="flex items-center gap-3"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <motion.div
                animate={{ 
                  rotate: [0, 5, -5, 0],
                }}
                transition={{ 
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="relative"
              >
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-gradient-to-br from-[#2a9d8f] to-[#1e3a5f] flex items-center justify-center shadow-lg">
                  <Coins className="w-5 h-5 md:w-6 md:h-6 text-white" />
                </div>
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute -top-1 -right-1 w-3 h-3 bg-yellow-400 rounded-full shadow-md"
                />
              </motion.div>
              <div>
                <h1 className="text-lg md:text-xl font-bold text-[#1e3a5f] tracking-tight">
                  Oshendja
                </h1>
                <p className="text-[10px] md:text-xs text-[#64748b] -mt-0.5">
                  Giving change with confidence
                </p>
              </div>
            </motion.div>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-2">
              <Button
                variant="ghost"
                onClick={onAboutClick}
                className="text-[#1e3a5f] hover:text-[#2a9d8f] hover:bg-[#2a9d8f]/10 rounded-xl transition-all duration-300"
              >
                <Info className="w-4 h-4 mr-2" />
                About
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="rounded-xl hover:bg-[#2a9d8f]/10"
              >
                {mobileMenuOpen ? (
                  <X className="w-5 h-5 text-[#1e3a5f]" />
                ) : (
                  <Menu className="w-5 h-5 text-[#1e3a5f]" />
                )}
              </Button>
            </div>
          </div>

          {/* Mobile Menu */}
          <motion.div
            initial={false}
            animate={{
              height: mobileMenuOpen ? "auto" : 0,
              opacity: mobileMenuOpen ? 1 : 0,
            }}
            transition={{ duration: 0.2 }}
            className="md:hidden overflow-hidden"
          >
            <div className="pt-4 pb-2 space-y-2">
              <Button
                variant="ghost"
                onClick={() => {
                  onAboutClick()
                  setMobileMenuOpen(false)
                }}
                className="w-full justify-start text-[#1e3a5f] hover:text-[#2a9d8f] hover:bg-[#2a9d8f]/10 rounded-xl"
              >
                <Info className="w-4 h-4 mr-2" />
                About
              </Button>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </header>
  )
}
