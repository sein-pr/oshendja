"use client"

import { motion } from "framer-motion"
import { Banknote, CircleDollarSign } from "lucide-react"

interface ChangeBreakdown {
  denomination: string
  count: number
  value: number
  type: "note" | "coin"
}

interface ChangeResultProps {
  breakdown: ChangeBreakdown[]
}

export function ChangeResult({ breakdown }: ChangeResultProps) {
  const noteColors: Record<string, { bg: string; border: string; text: string }> = {
    "N$200": { bg: "from-emerald-500 to-emerald-600", border: "border-emerald-300", text: "text-white" },
    "N$100": { bg: "from-blue-500 to-blue-600", border: "border-blue-300", text: "text-white" },
    "N$50": { bg: "from-purple-500 to-purple-600", border: "border-purple-300", text: "text-white" },
    "N$20": { bg: "from-orange-500 to-orange-600", border: "border-orange-300", text: "text-white" },
    "N$10": { bg: "from-red-500 to-red-600", border: "border-red-300", text: "text-white" },
    "N$5": { bg: "from-teal-500 to-teal-600", border: "border-teal-300", text: "text-white" },
  }

  const coinColors: Record<string, { bg: string; border: string }> = {
    "50c": { bg: "from-yellow-400 to-amber-500", border: "border-yellow-200" },
    "10c": { bg: "from-gray-300 to-gray-400", border: "border-gray-200" },
    "5c": { bg: "from-orange-300 to-orange-400", border: "border-orange-200" },
  }

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const item = {
    hidden: { opacity: 0, y: 20, scale: 0.8 },
    show: { opacity: 1, y: 0, scale: 1 },
  }

  return (
    <div className="space-y-4">
      <h3 className="text-sm font-semibold text-[#1e3a5f] uppercase tracking-wide flex items-center gap-2">
        <Banknote className="w-4 h-4 text-[#2a9d8f]" />
        Give Back:
      </h3>
      
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-2 gap-3"
      >
        {breakdown.map((item_data, index) => (
          <motion.div
            key={item_data.denomination}
            variants={item}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="relative overflow-hidden"
          >
            {item_data.type === "note" ? (
              <div
                className={`relative bg-gradient-to-br ${noteColors[item_data.denomination]?.bg || "from-gray-500 to-gray-600"} rounded-2xl p-4 shadow-lg border-2 ${noteColors[item_data.denomination]?.border || "border-gray-300"}`}
              >
                {/* Note pattern overlay */}
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute top-2 left-2 w-8 h-8 border-2 border-white rounded-full" />
                  <div className="absolute bottom-2 right-2 w-8 h-8 border-2 border-white rounded-full" />
                </div>
                
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-2">
                    <Banknote className="w-5 h-5 text-white/80" />
                    <span className="text-xs font-medium text-white/80 bg-white/20 px-2 py-0.5 rounded-full">
                      Note
                    </span>
                  </div>
                  <div className="text-2xl font-bold text-white mb-1">
                    {item_data.denomination}
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="text-white/90 text-sm">Quantity:</span>
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", bounce: 0.6, delay: index * 0.1 + 0.3 }}
                      className="bg-white/30 px-3 py-1 rounded-full text-white font-bold"
                    >
                      {item_data.count}x
                    </motion.span>
                  </div>
                </div>
              </div>
            ) : (
              <div
                className={`relative bg-gradient-to-br ${coinColors[item_data.denomination]?.bg || "from-yellow-400 to-amber-500"} rounded-2xl p-4 shadow-lg border-4 ${coinColors[item_data.denomination]?.border || "border-yellow-200"}`}
              >
                {/* Coin shine effect */}
                <motion.div
                  animate={{ 
                    x: ["-100%", "200%"],
                    opacity: [0, 0.5, 0]
                  }}
                  transition={{ 
                    duration: 2,
                    repeat: Infinity,
                    repeatDelay: 3
                  }}
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent skew-x-12"
                />
                
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-2">
                    <CircleDollarSign className="w-5 h-5 text-amber-800/60" />
                    <span className="text-xs font-medium text-amber-800/80 bg-white/40 px-2 py-0.5 rounded-full">
                      Coin
                    </span>
                  </div>
                  <div className="text-2xl font-bold text-amber-900 mb-1">
                    {item_data.denomination}
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="text-amber-800/90 text-sm">Quantity:</span>
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", bounce: 0.6, delay: index * 0.1 + 0.3 }}
                      className="bg-amber-900/20 px-3 py-1 rounded-full text-amber-900 font-bold"
                    >
                      {item_data.count}x
                    </motion.span>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}
