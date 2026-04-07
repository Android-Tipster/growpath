"use client";

import { useState } from "react";
import ResultCard from "./ResultCard";

export default function NutrientGuide() {
  const [stage, setStage] = useState("Vegetative");
  const [medium, setMedium] = useState("Coco Coir");
  const [symptoms, setSymptoms] = useState("");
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
          tool: "nutrient",
          inputs: { stage, medium, symptoms },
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
          Nutrient Guide
        </h2>
        <p className="text-brand-light/60 text-sm">
          Diagnose deficiencies and toxicities, get a targeted feeding schedule
          for your medium and stage.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-brand-card border border-brand-border rounded-xl p-6 space-y-5"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
              <option>Early Veg</option>
              <option>Late Veg</option>
              <option>Pre-Flower</option>
              <option>Flowering</option>
              <option>Late Flower</option>
              <option>Flush</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-sm text-brand-light font-medium">
              Growing Medium
            </label>
            <select
              value={medium}
              onChange={(e) => setMedium(e.target.value)}
              className="w-full bg-brand-dark border border-brand-border rounded-lg px-3 py-2.5 text-brand-text text-sm focus:outline-none focus:border-brand-green/70 transition-colors"
            >
              <option>Coco Coir</option>
              <option>Soil</option>
              <option>Hydro/DWC</option>
              <option>Aeroponics</option>
              <option>Perlite Mix</option>
            </select>
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-sm text-brand-light font-medium">
            Describe Symptoms
          </label>
          <textarea
            value={symptoms}
            onChange={(e) => setSymptoms(e.target.value)}
            rows={4}
            placeholder="e.g. Lower leaves turning yellow between the veins, slight curling upward, tips look burnt..."
            className="w-full bg-brand-dark border border-brand-border rounded-lg px-3 py-2.5 text-brand-text text-sm focus:outline-none focus:border-brand-green/70 transition-colors resize-none"
            required
          />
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
            "Diagnose & Guide"
          )}
        </button>
      </form>

      {(result || error) && (
        <ResultCard result={result} error={error} />
      )}
    </div>
  );
}
