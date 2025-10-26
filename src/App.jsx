import React, { useState } from "react";
import {BrowserRouter as Router,Routes, Route } from "react-router-dom"
import Home from "./pages/Home";
import Game from "./pages/Game";
function App() {
  return(
    <>
    <Router>
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/game" element={<Game />}></Route>
      </Routes>
    </Router>
    </>
  );
}

export default App;

     
