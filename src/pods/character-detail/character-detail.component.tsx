import React from "react";
import type { CharacterDetailVm } from "./character-detail.vm";
import classes from "./character-detail.module.scss";

interface Props {
  character: CharacterDetailVm;
  onBack: () => void;
}

export const CharacterDetailComponent: React.FC<Props> = ({
  character,
  onBack,
}) => {
  const statusClass = character.status.toLowerCase();

  return (
    <div className={classes.characterDetailContainer}>
      <button className={classes.btnBack} onClick={onBack}>
        ← Volver a la lista
      </button>

      <div className={classes.detailCard}>
        <img src={character.image} alt={character.name} />
        <div className={classes.info}>
          <h2>{character.name}</h2>
          <span
            className={`${classes.statusBadge} ${classes[statusClass] || ""}`}
          >
            {character.status}
          </span>

          <div className={classes.infoRow}>
            <p>
              <strong>Especie:</strong> {character.species}
            </p>
            <p>
              <strong>Género:</strong> {character.gender}
            </p>
            <p>
              <strong>Tipo:</strong> {character.type}
            </p>
            <p>
              <strong>Origen:</strong> {character.origin}
            </p>
            <p>
              <strong>Ubicación actual:</strong> {character.location}
            </p>
            <p>
              <strong>Episodios en los que aparece:</strong>{" "}
              {character.episodesCount}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
