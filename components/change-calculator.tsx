"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Calculator, Coins, ArrowRight, RefreshCw, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ChangeResult } from "./change-result"

interface ChangeBreakdown {
  denomination: string
  count: number
  value: number
  type: "note" | "coin"
}

export function ChangeCalculator() {
  const [amountOwed, setAmountOwed] = useState("")
  const [amountPaid, setAmountPaid] = useState("")
  const [change, setChange] = useState<number | null>(null)
  const [breakdown, setBreakdown] = useState<ChangeBreakdown[]>([])
  const [isCalculating, setIsCalculating] = useState(false)
  const [showResult, setShowResult] = useState(false)

  const calculateChange = () => {
    const owed = parseFloat(amountOwed)
    const paid = parseFloat(amountPaid)

    if (isNaN(owed) || isNaN(paid) || paid < owed) {
      return
    }

    setIsCalculating(true)
    setShowResult(false)

    // Simulate calculation animation
    setTimeout(() => {
      const totalChange = paid - owed
      setChange(totalChange)

      // Calculate breakdown in cents to avoid floating point issues
      let remainingCents = Math.round(totalChange * 100)
      const newBreakdown: ChangeBreakdown[] = []

      const denominations = [
        { name: "N$200", cents: 20000, type: "note" as const },
        { name: "N$100", cents: 10000, type: "note" as const },
        { name: "N$50", cents: 5000, type: "note" as const },
        { name: "N$20", cents: 2000, type: "note" as const },
        { name: "N$10", cents: 1000, type: "note" as const },
        { name: "N$5", cents: 500, type: "note" as const },
        { name: "50c", cents: 50, type: "coin" as const },
        { name: "10c", cents: 10, type: "coin" as const },
        { name: "5c", cents: 5, type: "coin" as const },
      ]

      for (const denom of denominations) {
        const count = Math.floor(remainingCents / denom.cents)
        if (count > 0) {
          newBreakdown.push({
            denomination: denom.name,
            count,
            value: denom.cents / 100,
            type: denom.type,
          })
          remainingCents -= count * denom.cents
        }
      }

      setBreakdown(newBreakdown)
      setIsCalculating(false)
      setShowResult(true)
    }, 800)
  }

  const resetCalculator = () => {
    setAmountOwed("")
    setAmountPaid("")
    setChange(null)
    setBreakdown([])
    setShowResult(false)
  }

  const isValid = amountOwed && amountPaid && parseFloat(amountPaid) >= parseFloat(amountOwed)

  return (
    <div className="w-full max-w-md mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass rounded-3xl p-6 md:p-8 shadow-xl border border-white/20"
      >
        {/* Header */}
        <div className="flex items-center justify-center gap-3 mb-8">
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
          >
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#2a9d8f] to-[#1e3a5f] flex items-center justify-center shadow-lg">
              <Calculator className="w-6 h-6 text-white" />
            </div>
          </motion.div>
          <div>
            <h2 className="text-xl font-semibold text-[#1e3a5f]">Calculate Change</h2>
            <p className="text-sm text-[#64748b]">Enter the amounts below</p>
          </div>
        </div>

        {/* Input Fields */}
        <div className="space-y-5">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Label htmlFor="owed" className="text-[#1e3a5f] font-medium mb-2 block">
              Amount Owed (N$)
            </Label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#2a9d8f] font-semibold">
                N$
              </span>
              <Input
                id="owed"
                type="number"
                placeholder="0.00"
                value={amountOwed}
                onChange={(e) => setAmountOwed(e.target.value)}
                className="pl-12 h-14 text-lg rounded-2xl border-2 border-[#e0e7ed] focus:border-[#2a9d8f] bg-white/50 transition-all duration-300"
                min="0"
                step="0.01"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Label htmlFor="paid" className="text-[#1e3a5f] font-medium mb-2 block">
              Amount Paid (N$)
            </Label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#2a9d8f] font-semibold">
                N$
              </span>
              <Input
                id="paid"
                type="number"
                placeholder="0.00"
                value={amountPaid}
                onChange={(e) => setAmountPaid(e.target.value)}
                className="pl-12 h-14 text-lg rounded-2xl border-2 border-[#e0e7ed] focus:border-[#2a9d8f] bg-white/50 transition-all duration-300"
                min="0"
                step="0.01"
              />
            </div>
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex gap-3 pt-2"
          >
            <Button
              onClick={calculateChange}
              disabled={!isValid || isCalculating}
              className="flex-1 h-14 rounded-2xl bg-gradient-to-r from-[#2a9d8f] to-[#38b2ac] hover:from-[#1d7a6f] hover:to-[#2a9d8f] text-white font-semibold text-lg shadow-lg transition-all duration-300 disabled:opacity-50"
            >
              {isCalculating ? (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                >
                  <Coins className="w-5 h-5" />
                </motion.div>
              ) : (
                <>
                  Calculate
                  <ArrowRight className="w-5 h-5 ml-2" />
                </>
              )}
            </Button>
            <Button
              onClick={resetCalculator}
              variant="outline"
              className="h-14 w-14 rounded-2xl border-2 border-[#e0e7ed] hover:bg-[#e0e7ed] transition-all duration-300"
            >
              <RefreshCw className="w-5 h-5 text-[#1e3a5f]" />
            </Button>
          </motion.div>
        </div>

        {/* Results */}
        <AnimatePresence mode="wait">
          {showResult && change !== null && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.4 }}
              className="mt-6 overflow-hidden"
            >
              <div className="h-px bg-gradient-to-r from-transparent via-[#2a9d8f] to-transparent mb-6" />
              
              {/* Total Change Display */}
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-center mb-6"
              >
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#2a9d8f]/10 mb-2">
                  <Sparkles className="w-4 h-4 text-[#2a9d8f]" />
                  <span className="text-sm font-medium text-[#2a9d8f]">Total Change</span>
                </div>
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", bounce: 0.5, delay: 0.3 }}
                  className="text-4xl md:text-5xl font-bold text-[#1e3a5f]"
                >
                  N${change.toFixed(2)}
                </motion.div>
              </motion.div>

              {/* Breakdown */}
              {breakdown.length > 0 && (
                <ChangeResult breakdown={breakdown} />
              )}

              {breakdown.length === 0 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center py-4"
                >
                  <p className="text-[#64748b]">No change needed - exact amount paid!</p>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  )
}
