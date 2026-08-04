import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { Navbar } from "@/common/components/navbar/navbar.component";
import { CharacterListScene } from "@/scenes/character-list.scene";
import { CharacterDetailScene } from "@/scenes/character-detail.scene";
import { LocationListScene } from "@/scenes/location-list.scene";
import { EpisodeListScene } from "@/scenes/episode-list.scene";

export const AppRouter: React.FC = () => {
  return (
    <Router>
      <Navbar />
      <main style={{ minHeight: "calc(100vh - 70px)" }}>
        <Routes>
          <Route path="/characters" element={<CharacterListScene />} />
          <Route path="/character/:id" element={<CharacterDetailScene />} />
          <Route path="/locations" element={<LocationListScene />} />
          <Route path="/episodes" element={<EpisodeListScene />} />
          <Route path="*" element={<Navigate to="/characters" replace />} />
        </Routes>
      </main>
    </Router>
  );
};
