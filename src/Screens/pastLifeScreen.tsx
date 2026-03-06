import React from "react";
import { MultiStepLoader } from "../components/multi-step-loader";
import {
  IconHourglass,
  IconHistory,
  IconRepeat,
  IconLink,
  IconBook,
} from "@tabler/icons-react";

export const pastLifeLoadingStates = [
  {
    icon: <IconHourglass size={32} stroke={1.5} />,
    title: "Reviewing Your Early Life",
    body: "Looking at key influences from your childhood and formative years.",
  },
  {
    icon: <IconHistory size={32} stroke={1.5} />,
    title: "Tracing Important Moments",
    body: "Identifying events that shaped your journey and decisions.",
  },
  {
    icon: <IconRepeat size={32} stroke={1.5} />,
    title: "Understanding Past Patterns",
    body: "Analyzing recurring behaviors and experiences from your past.",
  },
  {
    icon: <IconLink size={32} stroke={1.5} />,
    title: "Connecting Life Experiences",
    body: "Linking past situations that influenced your present path.",
  },
  {
    icon: <IconBook size={32} stroke={1.5} />,
    title: "Revealing Lessons from Your Past",
    body: "Highlighting insights and learnings from earlier phases of your life.",
  },
];

export default function PastLifeScreen() {
  return (
    <div className="w-full min-h-screen bg-neutral-950 flex items-center justify-center overflow-hidden font-sans">
      <MultiStepLoader loadingStates={pastLifeLoadingStates} duration={2500} />
    </div>
  );
}
