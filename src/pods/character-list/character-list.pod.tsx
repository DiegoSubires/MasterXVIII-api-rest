// src/pods/character-list/character-list.pod.tsx
import React from "react";
import { useNavigate } from "react-router-dom";
import { getCharacterList } from "./api/character-list.api";
import type { CharacterVm } from "./character-list.vm";
import { mapCharacterListFromApiToVm } from "./character-list.mapper";
import { CharacterListComponent } from "./character-list.component";

const ITEMS_PER_PAGE = 15;

const useDebounce = <T,>(value: T, delay: number = 500): T => {
  const [debouncedValue, setDebouncedValue] = React.useState<T>(value);

  React.useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(handler);
  }, [value, delay]);

  return debouncedValue;
};

export const CharacterListPod: React.FC = () => {
  const navigate = useNavigate();
  const [characters, setCharacters] = React.useState<CharacterVm[]>([]);
  const [currentPage, setCurrentPage] = React.useState<number>(1);
  const [totalPages, setTotalPages] = React.useState<number>(1);
  const [searchTerm, setSearchTerm] = React.useState<string>("");

  const debouncedSearchTerm = useDebounce(searchTerm, 400);

  React.useEffect(() => {
    const apiPage = Math.floor(((currentPage - 1) * ITEMS_PER_PAGE) / 20) + 1;

    getCharacterList(apiPage, debouncedSearchTerm)
      .then((response) => {
        const mappedCharacters = mapCharacterListFromApiToVm(response.results);

        // Recortamos el array para mostrar exactamente 15 ítems por vista
        const slicedCharacters = mappedCharacters.slice(0, ITEMS_PER_PAGE);
        setCharacters(slicedCharacters);

        // Recalculamos el total de páginas según el número total de ítems de la API
        const totalCount = response.info?.count ?? 0;
        const calculatedTotalPages = Math.ceil(totalCount / ITEMS_PER_PAGE);
        setTotalPages(calculatedTotalPages || 1);
      })
      .catch(() => {
        setCharacters([]);
        setTotalPages(1);
      });
  }, [currentPage, debouncedSearchTerm]);

  const handleSearchChange = (term: string) => {
    setSearchTerm(term);
    setCurrentPage(1);
  };

  const handleCharacterClick = (id: string) => {
    navigate(`/character/${id}`);
  };

  return (
    <CharacterListComponent
      characters={characters}
      currentPage={currentPage}
      totalPages={totalPages}
      searchTerm={searchTerm}
      onSearchChange={handleSearchChange}
      onPageChange={setCurrentPage}
      onCharacterClick={handleCharacterClick}
    />
  );
};
