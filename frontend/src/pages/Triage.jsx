import { useState } from "react";
import { AlertTriangle, Activity, ShieldAlert } from "lucide-react";
import PageShell from "../components/PageShell";
import { api } from "../api/client";

const initialForm = {
  symptoms: "",
  age: "",
  sex: "",
  duration: "",
};

const levelStyle = {
  EMERGENCY: "bg-alert-dim text-alert border-alert",
  URGENT: "bg-warn-dim text-warn border-warn",
  NON_URGENT: "bg-surface-raised text-text border-border-strong",
  SELF_CARE: "bg-good-dim text-good border-good",
};

export default function Triage() {
  const [form, setForm] = useState(initialForm);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function update(field, value) {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const data = await api.analyzeTriage({
        symptoms: form.symptoms,
        age: form.age ? Number(form.age) : null,
        sex: form.sex || null,
        duration: form.duration || null,
      });

      setResult(data);
    } catch (err) {
      setError(err.message || "Unable to analyze symptoms.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <PageShell>
      <div className="max-w-3xl mx-auto space-y-6">
        <div>
          <div className="flex items-center gap-2 text-accent mb-2">
            <Activity className="w-5 h-5" />
            <span className="text-xs font-mono uppercase tracking-widest">
              Health AI
            </span>
          </div>

          <h1 className="font-display text-3xl font-semibold">
            Emergency Triage
          </h1>

          <p className="text-text-muted mt-2">
            Describe your symptoms to receive an informational urgency
            assessment.
          </p>
        </div>

        <div className="border border-alert/40 bg-alert-dim rounded-xl p-4 flex gap-3">
          <AlertTriangle className="w-5 h-5 text-alert shrink-0" />

          <p className="text-sm text-text-muted leading-6">
            This tool does not diagnose medical conditions. If you believe
            you are experiencing an emergency, seek immediate professional
            medical care.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-surface border border-border rounded-2xl p-6 space-y-5"
        >
          <div>
            <label className="block text-sm font-medium mb-2">
              Symptoms
            </label>

            <textarea
              className="input min-h-32 resize-y"
              value={form.symptoms}
              onChange={(e) => update("symptoms", e.target.value)}
              placeholder="Describe your symptoms..."
              required
              minLength={3}
              maxLength={5000}
            />
          </div>

          <div className="grid sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">
                Age
              </label>

              <input
                className="input"
                type="number"
                min="0"
                max="120"
                value={form.age}
                onChange={(e) => update("age", e.target.value)}
                placeholder="Optional"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Sex
              </label>

              <select
                className="input"
                value={form.sex}
                onChange={(e) => update("sex", e.target.value)}
              >
                <option value="">Prefer not to say</option>
                <option value="female">Female</option>
                <option value="male">Male</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Duration
              </label>

              <input
                className="input"
                value={form.duration}
                onChange={(e) => update("duration", e.target.value)}
                placeholder="e.g. 2 hours"
                maxLength={200}
              />
            </div>
          </div>

          {error && (
            <p className="text-sm text-alert">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="btn-primary"
            disabled={loading}
          >
            {loading ? "Analyzing..." : "Assess urgency"}
          </button>
        </form>

        {result && (
          <div className="bg-surface border border-border rounded-2xl p-6 space-y-5">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-wide text-text-muted">
                  Assessment
                </p>

                <h2 className="font-display text-2xl font-semibold mt-1">
                  {result.urgency_level.replace("_", " ")}
                </h2>
              </div>

              <span
                className={`px-3 py-2 rounded-lg border text-xs font-mono ${
                  levelStyle[result.urgency_level] || levelStyle.NON_URGENT
                }`}
              >
                {result.urgency_level.replace("_", " ")}
              </span>
            </div>

            <div>
              <h3 className="font-medium mb-2">Risk summary</h3>
              <p className="text-sm text-text-muted leading-6">
                {result.risk_summary}
              </p>
            </div>

            {result.warning_signs?.length > 0 && (
              <div>
                <h3 className="font-medium mb-2 flex items-center gap-2">
                  <ShieldAlert className="w-4 h-4 text-alert" />
                  Warning signs
                </h3>

                <ul className="list-disc pl-5 text-sm text-text-muted space-y-1">
                  {result.warning_signs.map((sign) => (
                    <li key={sign}>{sign}</li>
                  ))}
                </ul>
              </div>
            )}

            <div>
              <h3 className="font-medium mb-2">
                Recommended action
              </h3>

              <p className="text-sm text-text-muted leading-6">
                {result.recommended_action}
              </p>
            </div>

            <p className="border-t border-border pt-4 text-xs text-text-faint">
              {result.disclaimer}
            </p>
          </div>
        )}
      </div>
    </PageShell>
  );
}