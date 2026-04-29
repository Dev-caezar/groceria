import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import LanndingPage from "./page/LanndingPage";
import DetailPage from "./page/DetailPage";
import Count from "./component/count";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LanndingPage />} />
        <Route path="product/:id" element={<DetailPage />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
