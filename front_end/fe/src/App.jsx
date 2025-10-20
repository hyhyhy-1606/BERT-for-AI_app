import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import LeftSection from "./components/LeftSection";
import RightSection from "./components/RightSection";
import Result from "./components/Result";
import Data from "./components/Data";
import "./App.css";

const App = () => {
  return (
    <div>
      <Router>
      <div className="app-container">
        <Navbar />

        <Routes>
          {/*chính */}
          <Route
            path="/"
            element={
              <div className="main-sections">
                <LeftSection />
                <RightSection />
              </div>
            }
          />        

          {/*phụ*/}  
          <Route path="/result" element={<Result />} />
          <Route path="/chart" element={<Data />} />
        </Routes>
      </div>
    </Router>
    </div>
    
  );
};

export default App;
