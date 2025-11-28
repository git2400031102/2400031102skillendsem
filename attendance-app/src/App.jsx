import React, { useReducer } from "react";

/*
  Attendance app using useReducer.
  Actions:
    - MARK_PRESENT  { type: 'MARK_PRESENT', payload: { id } }
    - MARK_ABSENT   { type: 'MARK_ABSENT', payload: { id } }
    - RESET         { type: 'RESET' }
*/

const initialStudents = [
  { id: 1, name: "Asha Rao", status: null },
  { id: 2, name: "Deepak Verma", status: null },
  { id: 3, name: "Meera Nair", status: null },
  { id: 4, name: "Rohit Singh", status: null },
  { id: 5, name: "Priya Patel", status: null }
];

function reducer(state, action) {
  switch (action.type) {
    case "MARK_PRESENT":
      return state.map((s) =>
        s.id === action.payload.id ? { ...s, status: "Present" } : s
      );
    case "MARK_ABSENT":
      return state.map((s) =>
        s.id === action.payload.id ? { ...s, status: "Absent" } : s
      );
    case "RESET":
      // reset statuses to null
      return state.map((s) => ({ ...s, status: null }));
    default:
      return state;
  }
}

export default function App() {
  const [students, dispatch] = useReducer(reducer, initialStudents);

  const presentCount = students.filter((s) => s.status === "Present").length;
  const absentCount = students.filter((s) => s.status === "Absent").length;
  const unmarkedCount = students.filter((s) => s.status === null).length;

  return (
    <div className="container">
      <h1>Classroom Attendance</h1>

      <div className="card">
        <h2>Students</h2>
        <ul className="student-list">
          {students.map((student) => (
            <li key={student.id} className="student-row">
              <div className="student-name">{student.name}</div>
              <div className="controls">
                <button
                  className={`btn ${student.status === "Present" ? "active" : ""}`}
                  onClick={() =>
                    dispatch({ type: "MARK_PRESENT", payload: { id: student.id } })
                  }
                >
                  Present
                </button>
                <button
                  className={`btn ${student.status === "Absent" ? "active absent" : ""}`}
                  onClick={() =>
                    dispatch({ type: "MARK_ABSENT", payload: { id: student.id } })
                  }
                >
                  Absent
                </button>
              </div>
              <div className={`status ${student.status ? student.status.toLowerCase() : ""}`}>
                {student.status ?? "—"}
              </div>
            </li>
          ))}
        </ul>

        <div className="bulk-controls">
          <button
            className="btn"
            onClick={() =>
              // mark all present
              students.forEach((s) =>
                dispatch({ type: "MARK_PRESENT", payload: { id: s.id } })
              )
            }
          >
            Mark All Present
          </button>
          <button
            className="btn"
            onClick={() =>
              students.forEach((s) =>
                dispatch({ type: "MARK_ABSENT", payload: { id: s.id } })
              )
            }
          >
            Mark All Absent
          </button>
          <button
            className="btn danger"
            onClick={() => dispatch({ type: "RESET" })}
          >
            Reset
          </button>
        </div>
      </div>

      <div className="card results">
        <h2>Final Attendance</h2>

        <table className="attendance-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {students.map((s, idx) => (
              <tr key={s.id}>
                <td>{idx + 1}</td>
                <td>{s.name}</td>
                <td className={s.status ? s.status.toLowerCase() : ""}>
                  {s.status ?? "Not marked"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="summary">
          <div>Total students: {students.length}</div>
          <div>Present: {presentCount}</div>
          <div>Absent: {absentCount}</div>
          <div>Unmarked: {unmarkedCount}</div>
        </div>
      </div>

      <footer className="footer">Built with useReducer — no nonsense.</footer>
    </div>
  );
}
