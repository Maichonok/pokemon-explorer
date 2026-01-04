import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { PokemonList } from "./pages/PokemonList";
import { PokemonDetail } from "./pages/PokemonDetail";
import { CssBaseline } from "@mui/material";

function App() {
  return (
    <BrowserRouter>
      <CssBaseline />
      <Routes>
        <Route path="/" element={<PokemonList />} />
        <Route path="/pokemon/:name" element={<PokemonDetail />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
