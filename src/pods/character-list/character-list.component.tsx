import React from "react";
import type { CharacterVm } from "./character-list.vm";
import { CharacterCard } from "./components/character-card.component";
import classes from "./character-list.module.scss";

interface Props {
  characters: CharacterVm[];
  onSelectCharacter: (id: string) => void;
}

export const CharacterListComponent: React.FC<Props> = ({
  characters,
  onSelectCharacter,
}) => {
  return (
    <div className={classes.characterListContainer}>
      <h1>Personajes de Rick y Morty</h1>
      <div className={classes.gridContainer}>
        {characters.map((character) => (
          <CharacterCard
            key={character.id}
            character={character}
            onSelect={onSelectCharacter}
          />
        ))}
      </div>
    </div>
  );
};
