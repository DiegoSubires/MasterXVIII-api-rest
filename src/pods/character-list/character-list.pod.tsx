import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getCharacterList } from "./api/character-list.api";
import { mapCharacterListFromApiToVm } from "./character-list.mapper";
import type { CharacterVm } from "./character-list.vm";
import { CharacterListComponent } from "./character-list.component";

export const CharacterListPod: React.FC = () => {
  const [characters, setCharacters] = useState<CharacterVm[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    getCharacterList()
      .then((data) => setCharacters(mapCharacterListFromApiToVm(data)))
      .catch((err) => console.error("Error al cargar la lista:", err));
  }, []);

  const handleSelectCharacter = (id: string) => {
    navigate(`/character/${id}`);
  };

  return (
    <CharacterListComponent
      characters={characters}
      onSelectCharacter={handleSelectCharacter}
    />
  );
};
