import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getCharacter, saveCharacter } from "./api/character-detail.api";
import type { CharacterDetailApi } from "./api/character-detail.api-model";
import {
  mapCharacterFromApiToVm,
  mapCharacterFromVmToApi,
} from "./character-detail.mapper";
import {
  type CharacterDetailVm,
  createEmptyCharacterDetail,
} from "./character-detail.vm";
import { CharacterDetailComponent } from "./character-detail.component";

export const CharacterDetailPod: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [characterVm, setCharacterVm] = React.useState<CharacterDetailVm>(
    createEmptyCharacterDetail(),
  );
  const [rawApiData, setRawApiData] = React.useState<CharacterDetailApi | null>(
    null,
  );

  React.useEffect(() => {
    if (id) {
      getCharacter(id).then((apiData) => {
        setRawApiData(apiData);
        setCharacterVm(mapCharacterFromApiToVm(apiData));
      });
    }
  }, [id]);

  const handleSave = async (updatedVm: CharacterDetailVm) => {
    if (!rawApiData) return;

    const apiToSave = mapCharacterFromVmToApi(updatedVm, rawApiData);
    const success = await saveCharacter(apiToSave);

    if (success) {
      alert("¡Frase guardada correctamente en el servidor Mock!");
      navigate("/characters");
    }
  };

  return (
    <CharacterDetailComponent
      key={characterVm.id}
      character={characterVm}
      onBack={() => navigate("/characters")}
      onSave={handleSave}
    />
  );
};
