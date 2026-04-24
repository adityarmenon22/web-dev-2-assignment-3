import { useState } from "react";

export default function AddStudentForm({ onAdd }) {
  const [name, setName]   = useState("");
  const [score, setScore] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    // Basic validation
    if (!name.trim()) {
      setError("Please enter a student name.");
      return;
    }
    if (score === "" || isNaN(score) || score < 0 || score > 100) {
      setError("Please enter a valid score between 0 and 100.");
      return;
    }

    onAdd(name.trim(), score);

    // Clear form after submission
    setName("");
    setScore("");
    setError("");
  }

  return (
    <section className="form-section">
      <h2 className="section-title">Add New Student</h2>
      <form className="add-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="studentName">Student Name</label>
          <input
            id="studentName"
            type="text"
            placeholder="e.g. Riya Kapoor"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="form-input"
          />
        </div>
        <div className="form-group">
          <label htmlFor="studentScore">Score (0–100)</label>
          <input
            id="studentScore"
            type="number"
            placeholder="e.g. 75"
            min="0"
            max="100"
            value={score}
            onChange={(e) => setScore(e.target.value)}
            className="form-input"
          />
        </div>
        <button type="submit" className="btn-add">
          + Add Student
        </button>
      </form>
      {error && <p className="form-error">{error}</p>}
    </section>
  );
}