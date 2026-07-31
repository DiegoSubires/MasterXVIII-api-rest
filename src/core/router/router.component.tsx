import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CharacterListScene } from "@/scenes/character-list.scene";
import { CharacterDetailScene } from "@/scenes/character-detail.scene";

export const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<CharacterListScene />} />
        <Route path="/character/:id" element={<CharacterDetailScene />} />
      </Routes>
    </BrowserRouter>
  );
};
