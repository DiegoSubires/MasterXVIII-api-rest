import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getCharacterDetail } from "@/pods/character-list/api/character-list.api";
import { mapCharacterDetailFromApiToVm } from "./character-detail.mapper";
import {
  type CharacterDetailVm,
  createEmptyCharacterDetail,
} from "./character-detail.vm";
import { CharacterDetailComponent } from "./character-detail.component";

export const CharacterDetailPod: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [character, setCharacter] = useState<CharacterDetailVm>(
    createEmptyCharacterDetail(),
  );
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    if (id) {
      getCharacterDetail(id)
        .then((data) => {
          setCharacter(mapCharacterDetailFromApiToVm(data));
        })
        .catch((err) => console.error("Error al obtener personaje:", err))
        .finally(() => setIsLoading(false));
    }
  }, [id]);

  const handleBack = () => {
    navigate("/");
  };

  if (isLoading) {
    return (
      <h2 style={{ textAlign: "center", marginTop: "2rem" }}>
        Cargando detalle...
      </h2>
    );
  }

  return <CharacterDetailComponent character={character} onBack={handleBack} />;
};
