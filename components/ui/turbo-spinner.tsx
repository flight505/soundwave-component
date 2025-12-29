"use client"

import * as React from "react"

export function TurboSpinner() {
    const [frame, setFrame] = React.useState(0)
    const frames = ["⠋", "⠙", "⠹", "⠸", "⠼", "⠴", "⠦", "⠧", "⠇", "⠏"]

    React.useEffect(() => {
        const timer = setInterval(() => {
            setFrame((prev) => (prev + 1) % frames.length)
        }, 80)
        return () => clearInterval(timer)
    }, [])

    return (
        <div className="font-mono text-zinc-400 text-sm w-4 flex items-center justify-center select-none">
            {frames[frame]}
        </div>
    )
}
