import { motion } from "framer-motion";
import { useState, useEffect } from "react";

interface LoadingState {
  icon: React.ReactNode;
  title: string;
  body: string;
}

interface MultiStepLoaderProps {
  loadingStates: LoadingState[];
  duration?: number;
}

export const MultiStepLoader = ({
  loadingStates,
  duration = 2500,
}: MultiStepLoaderProps) => {
  const [currentState, setCurrentState] = useState(0);

  // Infinite Loop Logic
  useEffect(() => {
    const timeout = setTimeout(() => {
      setCurrentState((prev) =>
        prev === loadingStates.length - 1 ? 0 : prev + 1
      );
    }, duration);

    return () => clearTimeout(timeout);
  }, [currentState, duration, loadingStates.length]);

  return (
    <div className="relative flex items-center justify-center w-full h-full px-4">
      {/* Ambient Background Glow - Purple */}
      <div className="absolute w-72 h-72 bg-[#8A38F5] rounded-full blur-[120px] opacity-20" />

      {/* Scroller Container */}
      <div className="relative w-full max-w-sm h-[400px] flex items-center justify-center pointer-events-none">
        {loadingStates.map((state, index) => {
          const offset = index - currentState;

          // NEW LOGIC: Symmetrical Fading for a true wheel effect
          let opacity = 0;
          if (offset === 0) opacity = 1; // Center (Active)
          else if (offset === 1 || offset === -1)
            opacity = 0.4; // 1 slot above or below
          else if (offset === 2 || offset === -2)
            opacity = 0.15; // 2 slots above or below
          else if (offset > 2) opacity = 0.05; // 3+ slots below (queued up)
          else if (offset < -2) opacity = 0; // 3+ slots above (completely hidden)

          const yPos = offset * 110;

          return (
            <motion.div
              key={index}
              initial={false}
              animate={{
                y: yPos,
                opacity: opacity,
                scale: offset === 0 ? 1 : 0.95,
              }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
              className="absolute flex flex-col items-center text-center w-full"
            >
              {/* Icon Container */}
              <div
                className={`mb-3 transition-colors duration-500 ${
                  offset === 0
                    ? "text-[#8A38F5] drop-shadow-[0_0_8px_rgba(138,56,245,0.6)]"
                    : "text-white/30"
                }`}
              >
                {state.icon}
              </div>

              {/* Glowing Active Title */}
              <span
                className={`font-semibold text-xl transition-colors duration-500 ${
                  offset === 0
                    ? "text-[#8A38F5] drop-shadow-[0_0_12px_rgba(138,56,245,0.8)]"
                    : "text-white"
                }`}
              >
                {state.title}
              </span>

              {/* Body Text */}
              <span
                className={`text-sm mt-2 px-4 transition-colors duration-500 ${
                  offset === 0 ? "text-white/90" : "text-white/50"
                }`}
              >
                {state.body}
              </span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
