import React from "react";
import { MultiStepLoader } from "../components/multi-step-loader";
import {
  IconCalendarEvent,
  IconPlanet,
  IconUser,
  IconRoute,
  IconYinYang,
  IconTelescope,
} from "@tabler/icons-react";

export const birthChartLoadingStates = [
  {
    icon: <IconCalendarEvent size={32} stroke={1.5} />,
    title: "Finding Your Birth Details",
    body: "Using your birth date, time, and place to create your cosmic snapshot.",
  },
  {
    icon: <IconPlanet size={32} stroke={1.5} />,
    title: "Placing the Planets",
    body: "Mapping the planetary positions at the moment you were born.",
  },
  {
    icon: <IconUser size={32} stroke={1.5} />,
    title: "Understanding Your Personality",
    body: "Interpreting your chart to reveal your core traits and tendencies.",
  },
  {
    icon: <IconRoute size={32} stroke={1.5} />,
    title: "Mapping Your Life Phases",
    body: "Identifying key life cycles and important turning points.",
  },
  {
    icon: <IconYinYang size={32} stroke={1.5} />,
    title: "Spotting Your Strengths & Challenges",
    body: "Highlighting your natural strengths and growth areas.",
  },
  {
    icon: <IconTelescope size={32} stroke={1.5} />,
    title: "Checking Current Planetary Movements",
    body: "Analyzing how current planetary shifts may affect you now.",
  },
  // 'Generation completeted' state is conditional statement.
  // To be triggered when API data loading is complted in the backend
  // In current code, icon has been changed to a 'Tick Mark'
  // Coor of title and icon has beed changed to #009680.
  {
    icon: <IconTelescope size={32} stroke={1.5} />,
    title: "Generation Completed!",
    body: "Your cosmic blueprint is ready to explore",
  },
];

export default function BirthChartScreen() {
  return (
    <div className="w-full min-h-screen bg-neutral-950 flex items-center justify-center overflow-hidden font-sans">
      <MultiStepLoader
        loadingStates={birthChartLoadingStates}
        duration={2500}
      />
    </div>
  );
}
