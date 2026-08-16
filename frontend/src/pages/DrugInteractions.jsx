import { useState } from "react";
import { api } from "../api/client";

export default function DrugInteractions() {
  const [medications, setMedications] = useState(["", ""]);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const updateMedication = (index, value) => {
    const updated = [...medications];
    updated[index] = value;
    setMedications(updated);
  };

  const addMedication = () => {
    if (medications.length < 10) {
      setMedications([...medications, ""]);
    }
  };

  const checkInteractions = async () => {
    const cleaned = medications
      .map((med) => med.trim())
      .filter(Boolean);

    if (cleaned.length < 2) {
      alert("Enter at least two medications.");
      return;
    }

    try {
      setLoading(true);
      setResult(null);

      const response = await api.checkDrugInteractions(cleaned);

        setResult(response);
    } catch (error) {
      console.error(error);
      alert(error.message || "Failed to check drug interactions.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: "700px", margin: "40px auto", padding: "20px" }}>
      <h1>Drug Interaction Checker</h1>

      <p>
        Enter the medications you are currently taking to check for
        potential interactions.
      </p>

      {medications.map((medication, index) => (
        <input
          key={index}
          type="text"
          placeholder={`Medication ${index + 1}`}
          value={medication}
          onChange={(e) => updateMedication(index, e.target.value)}
          style={{
            display: "block",
            width: "100%",
            padding: "12px",
            marginBottom: "10px",
            boxSizing: "border-box",
          }}
        />
      ))}

      {medications.length < 10 && (
        <button onClick={addMedication}>
          + Add medication
        </button>
      )}

      <button
        onClick={checkInteractions}
        disabled={loading}
        style={{ display: "block", marginTop: "20px" }}
      >
        {loading ? "Checking..." : "Check Interactions"}
      </button>

      {result && (
        <div style={{ marginTop: "30px" }}>
          <h2>Result</h2>

          <p>
            <strong>Overall Risk:</strong>{" "}
            {result.overall_risk}
          </p>

          {result.interactions.length === 0 ? (
            <p>No known interaction was identified.</p>
          ) : (
            result.interactions.map((interaction, index) => (
              <div key={index} style={{ marginBottom: "20px" }}>
                <h3>
                  {interaction.medication_a} +{" "}
                  {interaction.medication_b}
                </h3>

                <p>
                  <strong>Severity:</strong>{" "}
                  {interaction.severity}
                </p>

                <p>{interaction.explanation}</p>

                <p>
                  <strong>Recommendation:</strong>{" "}
                  {interaction.recommendation}
                </p>
              </div>
            ))
          )}

          <small>{result.disclaimer}</small>
        </div>
      )}
    </div>
  );
}