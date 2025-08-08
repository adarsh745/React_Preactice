import React from "react";
import "./App.css";
import Animation from "../Framer_Motion/animation";
import Card from "../card";
import Buttons from "../Buttons";
import Search from "./Search/Search";
import MovieSearch from "./Search/Searching2";
import ReactGraphs from "./Graphs/ReactGraphs";
import BasicPie from "./Graphs/Pie";
import { Route, Routes } from "react-router-dom";
import Graphs from "./pages/Graphs";

function App() {
  return (
    <>
    <Routes>
      <Route path="/" element={<Graphs></Graphs>}></Route>
    </Routes>
      {/* <ReactGraphs></ReactGraphs> */}
      {/* <BasicPie></BasicPie> */}
    </>
  );
}

export default App;
