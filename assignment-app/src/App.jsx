import { useState } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./Home";
import Search from "./Search";

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedOption, setSelectedOption] = useState(""); 
  const [stats, setStats] = useState( {
    usage: { average: 0, median: 0 },
    appCount: { average: 0, median: 0 },
    screenTime: { average: 0, median: 0 },
    age: { average: 0, median: 0 },
    count: 0
  });

  const context = {
    searchTerm,
    selectedOption,
    stats,
    setSearchTerm,
    setSelectedOption,
    setStats
  };

  return (
     <BrowserRouter>
      <div>
        {/* Navigation Bar */}
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top">
          <div className="container-fluid">
            <div className="navbar-nav">
              <Link className="nav-link" to="/">User Behavior Dataset</Link>
              <Link className="nav-link" to="/search">Search through dataset</Link>
            </div>
          </div>
        </nav>
        <hr />

        {/* Main Content Area */}
        <div className="container mt-3">
          <Routes>
            <Route path="/" element={<Home/>} />
            <Route path="/search" element={<Search context={context} />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
