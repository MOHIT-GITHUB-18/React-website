// App.jsx
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import Home from "./components/Home";
import Agency from "./components/Agency";
import Project from "./components/Project";
import Nav from "./components/Nav";
import PageWrapper from "./components/PageWrapper";

function AnimatedRoutes() {
  const location = useLocation();

  return (
      <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageWrapper><Home /></PageWrapper>} />
        <Route path="/agency" element={<PageWrapper><Agency /></PageWrapper>} />
        <Route path="/project" element={<PageWrapper><Project /></PageWrapper>} />
        <Route path="/nav" element={<PageWrapper><Nav /></PageWrapper>} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <Router>
      <AnimatedRoutes />
    </Router>
  );
}
