import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { CharacterListScene } from "@/scenes/character-list.scene";
import { CharacterDetailScene } from "@/scenes/character-detail.scene";

export const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<CharacterListScene />} />
        <Route path="/characters" element={<Navigate to="/" replace />} />
        <Route path="/character/:id" element={<CharacterDetailScene />} />
      </Routes>
    </BrowserRouter>
  );
};
