"use client";

import { useState } from "react";
import ResultCard from "./ResultCard";

export default function LightPlanner() {
  const [lightType, setLightType] = useState("LED (HLG/QB Quality)");
  const [wattage, setWattage] = useState("600");
  const [spaceValue, setSpaceValue] = useState("1.2");
  const [spaceUnit, setSpaceUnit] = useState("m²");
  const [lightHours, setLightHours] = useState(18);
  const [apiKey, setApiKey] = useState("");
  const [showKey, setShowKey] = useState(false);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  function getSpaceInM2() {
    const val = parseFloat(spaceValue);
    if (spaceUnit === "ft²") {
      return (val * 0.092903).toFixed(3);
    }
    return spaceValue;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setResult(null);
    setError(null);

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tool: "light",
          inputs: {
            lightType,
            wattage,
            spaceSize: getSpaceInM2(),
            lightHours: String(lightHours),
          },
          apiKey: apiKey || undefined,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Something went wrong.");
      } else {
        setResult(data.result);
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-brand-text mb-1">
          Light Planner
        </h2>
        <p className="text-brand-light/60 text-sm">
          Calculate PPFD and Daily Light Integral (DLI) for your setup, and get
          positioning recommendations.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-brand-card border border-brand-border rounded-xl p-6 space-y-5"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-sm text-brand-light font-medium">
              Light Type
            </label>
            <select
              value={lightType}
              onChange={(e) => setLightType(e.target.value)}
              className="w-full bg-brand-dark border border-brand-border rounded-lg px-3 py-2.5 text-brand-text text-sm focus:outline-none focus:border-brand-green/70 transition-colors"
            >
              <option>LED (HLG/QB Quality)</option>
              <option>LED (Budget/Blurple)</option>
              <option>HPS/MH</option>
              <option>T5 Fluorescent</option>
              <option>CMH/LEC</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-sm text-brand-light font-medium">
              Wattage (W)
            </label>
            <input
              type="number"
              value={wattage}
              onChange={(e) => setWattage(e.target.value)}
              placeholder="600"
              min="1"
              className="w-full bg-brand-dark border border-brand-border rounded-lg px-3 py-2.5 text-brand-text text-sm focus:outline-none focus:border-brand-green/70 transition-colors"
              required
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-sm text-brand-light font-medium">
            Grow Space Size
          </label>
          <div className="flex gap-2">
            <input
              type="number"
              value={spaceValue}
              onChange={(e) => setSpaceValue(e.target.value)}
              placeholder="1.2"
              step="0.01"
              min="0.01"
              className="flex-1 bg-brand-dark border border-brand-border rounded-lg px-3 py-2.5 text-brand-text text-sm focus:outline-none focus:border-brand-green/70 transition-colors"
              required
            />
            <select
              value={spaceUnit}
              onChange={(e) => setSpaceUnit(e.target.value)}
              className="bg-brand-dark border border-brand-border rounded-lg px-3 py-2.5 text-brand-text text-sm focus:outline-none focus:border-brand-green/70 transition-colors"
            >
              <option>m²</option>
              <option>ft²</option>
            </select>
          </div>
          {spaceUnit === "ft²" && (
            <p className="text-xs text-brand-text/40">
              = {getSpaceInM2()} m² (converted automatically)
            </p>
          )}
        </div>

        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <label className="text-sm text-brand-light font-medium">
              Daily Light Hours
            </label>
            <span className="text-brand-green font-semibold text-sm tabular-nums">
              {lightHours}h
              <span className="text-brand-text/30 font-normal ml-1 text-xs">
                {lightHours >= 18
                  ? "(veg schedule)"
                  : lightHours <= 12
                  ? "(flower schedule)"
                  : "(transition)"}
              </span>
            </span>
          </div>
          <input
            type="range"
            min="8"
            max="24"
            value={lightHours}
            onChange={(e) => setLightHours(Number(e.target.value))}
            className="w-full accent-brand-green"
          />
          <div className="flex justify-between text-xs text-brand-text/30">
            <span>8h</span>
            <span>12h flower</span>
            <span>18h veg</span>
            <span>24h</span>
          </div>
        </div>

        <div className="border-t border-brand-border pt-4 space-y-2">
          <button
            type="button"
            onClick={() => setShowKey(!showKey)}
            className="text-xs text-brand-text/40 hover:text-brand-light transition-colors flex items-center gap-1"
          >
            🔑 {showKey ? "Hide" : "Show"} Anthropic API Key (optional)
          </button>
          {showKey && (
            <input
              type="password"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="sk-ant-..."
              className="w-full bg-brand-dark border border-brand-border rounded-lg px-3 py-2 text-brand-text text-sm focus:outline-none focus:border-brand-green/70 transition-colors font-mono"
            />
          )}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-brand-green text-brand-dark font-semibold py-3 rounded-lg hover:bg-brand-light transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <span className="inline-block w-4 h-4 border-2 border-brand-dark/30 border-t-brand-dark rounded-full animate-spin" />
              Analyzing...
            </>
          ) : (
            "Calculate DLI"
          )}
        </button>
      </form>

      {(result || error) && (
        <ResultCard result={result} error={error} />
      )}
    </div>
  );
}
