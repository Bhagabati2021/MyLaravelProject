import { useState } from "react";

import { Routes, Route } from "react-router-dom";
import MyRouter from "./Component/router";
import Navbar from "./Component/navbar";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Navbar />
      <MyRouter />
    </>
  );
}

export default App;
