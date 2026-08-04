import React from "react";
import type { EpisodeVm } from "./episode-list.vm";
import { EpisodeCard } from "./components/episode-card.component";
import classes from "./episode-list.module.scss";

interface Props {
  episodes: EpisodeVm[];
  currentPage: number;
  totalPages: number;
  searchTerm: string;
  onSearchChange: (term: string) => void;
  onPageChange: (newPage: number) => void;
}

export const EpisodeListComponent: React.FC<Props> = ({
  episodes,
  currentPage,
  totalPages,
  searchTerm,
  onSearchChange,
  onPageChange,
}) => {
  return (
    <div className={classes.episodeListContainer}>
      <h1 className={classes.title}>Episodios</h1>

      <div className={classes.searchBar}>
        <input
          type="text"
          placeholder="Buscar episodio por nombre..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      <div className={classes.gridContainer}>
        {episodes.length > 0 ? (
          episodes.map((episode) => (
            <EpisodeCard key={episode.id} episode={episode} />
          ))
        ) : (
          <p className={classes.noResults}>No se encontraron episodios.</p>
        )}
      </div>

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
