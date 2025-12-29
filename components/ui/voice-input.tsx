"use client"

import React, { useState, useEffect } from "react"
import { motion, AnimatePresence } from "motion/react"
import { TurboSpinner } from "./turbo-spinner"
import { cn } from "@/lib/utils"

interface VoiceInputProps {
    onStart?: () => void
    onStop?: () => void
    className?: string
}

export function VoiceInput({ onStart, onStop, className }: VoiceInputProps) {
    const [isListening, setIsListening] = useState(false)
    const [mounted, setMounted] = useState(false)

    // Avoid hydration mismatch by waiting for mount
    useEffect(() => {
        setMounted(true)
    }, [])

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.code === "Space") {
                e.preventDefault()
                toggleListening()
            }
        }
        window.addEventListener("keydown", handleKeyDown)
        return () => window.removeEventListener("keydown", handleKeyDown)
    }, [isListening])

    const toggleListening = () => {
        const nextState = !isListening
        setIsListening(nextState)
        if (nextState) onStart?.()
        else onStop?.()
    }

    if (!mounted) return <div className="h-10 invisible" />

    return (
        <div className={cn("flex flex-col items-center justify-center p-4", className)}>
            <motion.div
                className={cn(
                    "bg-black flex items-center justify-center cursor-pointer transition-colors duration-300",
                    !isListening && "border border-neutral-700 shadow-sm"
                )}
                animate={{
                    width: isListening ? 140 : 32,
                    height: isListening ? 40 : 8,
                    borderRadius: isListening ? 20 : 4,
                }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                onClick={toggleListening}
            >
                <AnimatePresence mode="wait">
                    {isListening && (
                        <motion.div
                            key="active-content"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.15 }}
                            className="flex items-center gap-3 px-3"
                        >
                            <TurboSpinner />
                            <div className="flex gap-1 items-center h-4">
                                {[...Array(9)].map((_, i) => (
                                    <Bar key={i} index={i} />
                                ))}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.div>
        </div>
    )
}

function Bar({ index }: { index: number }) {
    // Use index to create deterministic "randomness" or stable offsets
    // This avoids re-calculating random values every render
    return (
        <motion.div
            className="w-[3px] bg-gradient-to-b from-neutral-500 via-neutral-300 to-neutral-500 rounded-full"
            animate={{
                height: [4, 6 + (index % 3) * 4, 12, 6, 4],
            }}
            transition={{
                duration: 0.6,
                repeat: Infinity,
                delay: index * 0.08,
                ease: "easeInOut",
            }}
        />
    )
}
