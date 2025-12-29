
import { VoiceInput } from "@/components/ui/voice-input";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-24 bg-neutral-50 dark:bg-neutral-900">
      <div className="z-10 w-full max-w-5xl items-center justify-center font-mono text-sm flex gap-4 flex-col">
        <h1 className="text-2xl font-bold mb-8 text-neutral-800 dark:text-neutral-200">Voice Input Demo</h1>
        <VoiceInput />
        {/* Placeholder for images if needed, but user just wants the demo */}
      </div>
    </div>
  );
}
