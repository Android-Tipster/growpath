"use client";

import { useState } from "react";
import ResultCard from "./ResultCard";

export default function VPDAdvisor() {
  const [temp, setTemp] = useState("25");
  const [unit, setUnit] = useState("C");
  const [humidity, setHumidity] = useState(60);
  const [stage, setStage] = useState("Vegetative");
  const [apiKey, setApiKey] = useState("");
  const [showKey, setShowKey] = useState(false);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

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
          tool: "vpd",
          inputs: { temp, unit, humidity: String(humidity), stage },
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
          VPD Advisor
        </h2>
        <p className="text-brand-light/60 text-sm">
          Calculate Vapor Pressure Deficit and get actionable environment
          adjustments for your growth stage.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-brand-card border border-brand-border rounded-xl p-6 space-y-5"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-sm text-brand-light font-medium">
              Temperature
            </label>
            <div className="flex gap-2">
              <input
                type="number"
                value={temp}
                onChange={(e) => setTemp(e.target.value)}
                className="flex-1 bg-brand-dark border border-brand-border rounded-lg px-3 py-2.5 text-brand-text text-sm focus:outline-none focus:border-brand-green/70 transition-colors"
                placeholder="25"
                required
              />
              <select
                value={unit}
                onChange={(e) => setUnit(e.target.value)}
                className="bg-brand-dark border border-brand-border rounded-lg px-3 py-2.5 text-brand-text text-sm focus:outline-none focus:border-brand-green/70 transition-colors"
              >
                <option value="C">°C</option>
                <option value="F">°F</option>
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-sm text-brand-light font-medium">
              Growth Stage
            </label>
            <select
              value={stage}
              onChange={(e) => setStage(e.target.value)}
              className="w-full bg-brand-dark border border-brand-border rounded-lg px-3 py-2.5 text-brand-text text-sm focus:outline-none focus:border-brand-green/70 transition-colors"
            >
              <option>Seedling</option>
              <option>Vegetative</option>
              <option>Flowering</option>
            </select>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <label className="text-sm text-brand-light font-medium">
              Relative Humidity
            </label>
            <span className="text-brand-green font-semibold text-sm tabular-nums">
              {humidity}%
            </span>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            value={humidity}
            onChange={(e) => setHumidity(Number(e.target.value))}
            className="w-full accent-brand-green"
          />
          <div className="flex justify-between text-xs text-brand-text/30">
            <span>0%</span>
            <span>50%</span>
            <span>100%</span>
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
            "Calculate VPD"
          )}
        </button>
      </form>

      {(result || error) && (
        <ResultCard result={result} error={error} />
      )}
    </div>
  );
}
