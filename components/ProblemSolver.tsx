"use client";

import { useState } from "react";
import ResultCard from "./ResultCard";

const SEVERE_KEYWORDS = [
  "root rot",
  "spider mite",
  "fungus gnat",
  "mold",
  "bud rot",
  "powdery mildew",
  "aphid",
  "thrips",
  "infestation",
  "dying",
  "wilting",
  "collapsed",
];

export default function ProblemSolver() {
  const [symptoms, setSymptoms] = useState("");
  const [plantType, setPlantType] = useState("");
  const [age, setAge] = useState("");
  const [environment, setEnvironment] = useState("");
  const [apiKey, setApiKey] = useState("");
  const [showKey, setShowKey] = useState(false);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const hasSevereKeywords =
    result &&
    SEVERE_KEYWORDS.some(
      (kw) =>
        result.toLowerCase().includes(kw) ||
        symptoms.toLowerCase().includes(kw)
    );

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
          tool: "problem",
          inputs: { symptoms, plantType, age, environment },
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
          Problem Solver
        </h2>
        <p className="text-brand-light/60 text-sm">
          Describe what you see and get a ranked diagnosis with specific
          treatments and confirmation steps.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-brand-card border border-brand-border rounded-xl p-6 space-y-5"
      >
        <div className="space-y-1.5">
          <label className="text-sm text-brand-light font-medium">
            Describe Symptoms
          </label>
          <textarea
            value={symptoms}
            onChange={(e) => setSymptoms(e.target.value)}
            rows={4}
            placeholder="Describe what you see: leaf color, texture, spots, smell, behavior... Be as specific as possible."
            className="w-full bg-brand-dark border border-brand-border rounded-lg px-3 py-2.5 text-brand-text text-sm focus:outline-none focus:border-brand-green/70 transition-colors resize-none"
            required
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-sm text-brand-light font-medium">
              What Are You Growing?
            </label>
            <input
              type="text"
              value={plantType}
              onChange={(e) => setPlantType(e.target.value)}
              placeholder="e.g. Basil, Tomato, Cannabis"
              className="w-full bg-brand-dark border border-brand-border rounded-lg px-3 py-2.5 text-brand-text text-sm focus:outline-none focus:border-brand-green/70 transition-colors"
              required
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-sm text-brand-light font-medium">
              Age / Stage
            </label>
            <input
              type="text"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              placeholder="e.g. 3 weeks, week 4 of flower"
              className="w-full bg-brand-dark border border-brand-border rounded-lg px-3 py-2.5 text-brand-text text-sm focus:outline-none focus:border-brand-green/70 transition-colors"
              required
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-sm text-brand-light font-medium">
            Environment Details
          </label>
          <textarea
            value={environment}
            onChange={(e) => setEnvironment(e.target.value)}
            rows={3}
            placeholder="Temperature, humidity, lights used, medium, last watering, pH, EC/PPM readings..."
            className="w-full bg-brand-dark border border-brand-border rounded-lg px-3 py-2.5 text-brand-text text-sm focus:outline-none focus:border-brand-green/70 transition-colors resize-none"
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
            "Diagnose Problem"
          )}
        </button>
      </form>

      {hasSevereKeywords && result && (
        <div className="flex items-start gap-3 bg-brand-amber/10 border border-brand-amber/40 rounded-xl p-4">
          <span className="text-brand-amber text-lg">⚠️</span>
          <p className="text-brand-amber text-sm">
            Potential serious issue detected. Act promptly and isolate affected
            plants if possible.
          </p>
        </div>
      )}

      {(result || error) && (
        <ResultCard result={result} error={error} />
      )}
    </div>
  );
}
