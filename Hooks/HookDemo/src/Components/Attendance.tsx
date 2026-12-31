import { useState } from "react";

function Attendance() {

  const [present, setPresent] = useState(0);

  return (
    <div>
      <h2>Students Present: {present}</h2>

      <button
        onClick={() => setPresent(p => p + 1)}
      >
        Mark Present
      </button>

      <button
        onClick={() => setPresent(p => Math.max(0, p - 1))}
      >
        Undo
      </button>
    </div>
  );
}

export default Attendance;