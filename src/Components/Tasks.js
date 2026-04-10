import React from "react";

function Tasks() {
  return (
    <div>
      <h3>Task Page</h3>
      <input type="text" placeholder="Enter task..." />
      <button>Add</button>

      <ul>
        <li>✔ Task 1 ❌</li>
        <li>✔ Task 2 ❌</li>
      </ul>
    </div>
  );
}

export default Tasks;