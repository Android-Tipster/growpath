"use client";

import { useState } from "react";
import VPDAdvisor from "@/components/VPDAdvisor";
import NutrientGuide from "@/components/NutrientGuide";
import LightPlanner from "@/components/LightPlanner";
import ProblemSolver from "@/components/ProblemSolver";

type Tab = "vpd" | "nutrient" | "light" | "problem";

const tabs: { id: Tab; label: string; icon: string }[] = [
  { id: "vpd", label: "VPD Advisor", icon: "💧" },
  { id: "nutrient", label: "Nutrient Guide", icon: "🌿" },
  { id: "light", label: "Light Planner", icon: "☀️" },
  { id: "problem", label: "Problem Solver", icon: "🔍" },
];

export default function Home() {
  const [activeTab, setActiveTab] = useState<Tab>("vpd");

  return (
    <div className="min-h-screen bg-brand-dark flex flex-col">
      <header className="border-b border-brand-border bg-brand-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center gap-3">
          <span className="text-3xl">🌱</span>
          <div>
            <h1 className="text-2xl font-bold text-brand-green tracking-tight">
              GrowPath
            </h1>
            <p className="text-brand-light text-xs opacity-70">
              AI Indoor Growing Advisor
            </p>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-4xl mx-auto w-full px-4 py-6">
        <nav className="flex gap-2 mb-6 flex-wrap">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                activeTab === tab.id
                  ? "bg-brand-green text-brand-dark shadow-lg shadow-brand-green/20"
                  : "bg-brand-card border border-brand-border text-brand-light hover:border-brand-green/50 hover:text-brand-text"
              }`}
            >
              <span>{tab.icon}</span>
              <span>{tab.label}</span>
            </button>
          ))}
        </nav>

        <div className="animate-in fade-in duration-300">
          {activeTab === "vpd" && <VPDAdvisor />}
          {activeTab === "nutrient" && <NutrientGuide />}
          {activeTab === "light" && <LightPlanner />}
          {activeTab === "problem" && <ProblemSolver />}
        </div>
      </main>

      <footer className="border-t border-brand-border py-4 text-center text-brand-text/40 text-xs">
        Built for indoor growers &bull; Powered by Claude AI
      </footer>
    </div>
  );
}
