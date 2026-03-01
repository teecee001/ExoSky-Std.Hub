import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Onboarding from "./pages/Onboarding";
import Vault from "./pages/Vault";
import VictoryMap from "./pages/VictoryMap";
import ApexMentor from "./pages/ApexMentor";
import ExamWarRoom from "./pages/ExamWarRoom";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Onboarding />} />
          <Route path="vault" element={<Vault />} />
          <Route path="map" element={<VictoryMap />} />
          <Route path="mentor" element={<ApexMentor />} />
          <Route path="war-room" element={<ExamWarRoom />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
