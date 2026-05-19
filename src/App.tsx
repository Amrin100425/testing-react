import React from "react";
import ListGroup from "./components/ListGroup";
import Message from "./Message";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Link } from "react-router-dom";
function App() {
  const headStyle = {
    display: "flex",
    justifyContent: "center",
    backgroundColor: "lightblue",
    padding: "20px",
    marginright: "20px",
  };
  const navStyle = {
    display: "flex",
    gap: "100px",
    backgroundColor: "lightgray",
    textDecoration: "none",
  };
  return (
    <BrowserRouter>
      <header style={headStyle}>
        <button className="btn btn-outline-primary " style={navStyle}>
          <Link to="/">Home</Link>
        </button>
        <button className="btn btn-outline-primary" style={navStyle}>
          <Link to="/list">List Group</Link>
        </button>
        <button className="btn btn-outline-primary" style={navStyle}>
          <Link to="/message">Message</Link>
        </button>
      </header>

      <Routes>
        <Route path="/" element={<h1>Home Page</h1>} />
        <Route path="/list" element={<ListGroup />} />
        <Route path="/message" element={<Message />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
