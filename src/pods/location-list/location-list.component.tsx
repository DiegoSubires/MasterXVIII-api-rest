import React from "react";
import type { LocationVm } from "./location-list.vm";
import { LocationCard } from "./components/location-card.component";
import classes from "./location-list.module.scss";

interface Props {
  locations: LocationVm[];
  currentPage: number;
  totalPages: number;
  searchTerm: string;
  onSearchChange: (term: string) => void;
  onPageChange: (newPage: number) => void;
}

export const LocationListComponent: React.FC<Props> = ({
  locations,
  currentPage,
  totalPages,
  searchTerm,
  onSearchChange,
  onPageChange,
}) => {
  return (
    <div className={classes.locationListContainer}>
      <h1 className={classes.title}>Lugares</h1>

      {/* BARRA DE BÚSQUEDA */}
      <div className={classes.searchBar}>
        <input
          type="text"
          placeholder="Buscar lugar por nombre..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      {/* REJILLA DE LUGARES */}
      <div className={classes.gridContainer}>
        {locations.length > 0 ? (
          locations.map((location) => (
            <LocationCard key={location.id} location={location} />
          ))
        ) : (
          <p className={classes.noResults}>No se encontraron lugares.</p>
        )}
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
