import { useState } from "react";

export default function StudentRow({ index, student, onUpdateScore }) {
  const [inputVal, setInputVal] = useState(student.score);

  const isPassing = student.score >= 40;

  function handleUpdate() {
    if (inputVal === "" || isNaN(inputVal)) return;
    onUpdateScore(student.id, inputVal);
  }

  // Also update on Enter key
  function handleKeyDown(e) {
    if (e.key === "Enter") handleUpdate();
  }

  return (
    <tr className="student-row">
      <td className="td-index">{index}</td>
      <td className="td-name">{student.name}</td>
      <td className="td-score">{student.score}</td>
      <td className="td-status">
        <span className={isPassing ? "badge pass" : "badge fail"}>
          {isPassing ? "✅ Pass" : "❌ Fail"}
        </span>
      </td>
      <td className="td-update">
        <div className="update-row">
          <input
            type="number"
            min="0"
            max="100"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            onKeyDown={handleKeyDown}
            className="score-input"
          />
          <button className="btn-update" onClick={handleUpdate}>
            Update
          </button>
        </div>
      </td>
    </tr>
  );
}