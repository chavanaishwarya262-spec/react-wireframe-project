import React, { useState } from "react";
import Header from "./Components/Header";
import Footer from "./Components/Footer";
import Home from "./Components/Home";
import Tasks from "./Components/Tasks";
import About from "./Components/About";
import "./App.css";

function App() {
  const [page, setPage] = useState("home");

  const renderPage = () => {
    if (page === "home") return <Home />;
    if (page === "tasks") return <Tasks />;
    if (page === "about") return <About />;
  };

  return (
    <div>
      <Header setPage={setPage} />
      <div className="body">
        {renderPage()}
      </div>
      <Footer />
    </div>
  );
}

export default App;