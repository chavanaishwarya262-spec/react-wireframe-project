import React from "react";

function Header({ setPage }) {
  return (
    <div className="header">
      <h2>My React App</h2>
      <nav>
        <button onClick={() => setPage("home")}>Home</button>
        <button onClick={() => setPage("tasks")}>Tasks</button>
        <button onClick={() => setPage("about")}>About</button>
      </nav>
    </div>
  );
}

export default Header;