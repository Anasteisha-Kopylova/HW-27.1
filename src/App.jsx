import React from "react";
import { ThemeProvider } from "./context/ThemeContext";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Todo from "./components/Todo";
import Contact from "./components/Contact";
import About from "./components/About";
import ErrorBoundary from "./components/ErrorBoundary";

function Empty() {
  return null;
}

export default function App() {
  return (
    <ThemeProvider>
      <ErrorBoundary>
        <Router>
          <Header />
          <Routes>
            <Route path="/" element={<Empty />} />
            <Route path="/home" element={<Todo />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </Router>
      </ErrorBoundary>
    </ThemeProvider>
  );
}
