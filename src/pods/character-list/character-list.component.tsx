import React from "react";
import type { CharacterVm } from "./character-list.vm";
import { CharacterCard } from "./components/character-card.component";
import classes from "./character-list.module.scss";

interface Props {
  characters: CharacterVm[];
  currentPage: number;
  totalPages: number;
  searchTerm: string;
  onSearchChange: (term: string) => void;
  onPageChange: (newPage: number) => void;
  onCharacterClick: (id: string) => void;
}

export const CharacterListComponent: React.FC<Props> = ({
  characters,
  currentPage,
  totalPages,
  searchTerm,
  onSearchChange,
  onPageChange,
  onCharacterClick,
}) => {
  return (
    <div className={classes.characterListContainer}>
      {/* BARRA DE BÚSQUEDA */}
      <div className={classes.searchBar}>
        <input
          type="text"
          placeholder="Buscar personaje por nombre..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      {/* REJILLA DE PERSONAJES */}
      <div className={classes.gridContainer}>
        {characters.map((character) => (
          <CharacterCard
            key={character.id}
            character={character}
            onSelect={onCharacterClick}
          />
        ))}
      </div>

      {/* CONTROLES DE PAGINACIÓN */}
      <div className={classes.pagination}>
        <button
          disabled={currentPage <= 1}
          onClick={() => onPageChange(currentPage - 1)}
        >
          ← Anterior
        </button>
        <span>
          Página {currentPage} de {totalPages || 1}
        </span>
        <button
          disabled={currentPage >= totalPages}
          onClick={() => onPageChange(currentPage + 1)}
        >
          Siguiente →
        </button>
      </div>
    </div>
  );
};
