import React from "react";
import { getEpisodeList } from "./api/episode-list.api";
import type { EpisodeVm } from "./episode-list.vm";
import { mapEpisodeListFromApiToVm } from "./episode-list.mapper";
import { EpisodeListComponent } from "./episode-list.component";

const ITEMS_PER_PAGE = 15;

const useDebounce = <T,>(value: T, delay: number = 400): T => {
  const [debouncedValue, setDebouncedValue] = React.useState<T>(value);

  React.useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(handler);
  }, [value, delay]);

  return debouncedValue;
};

export const EpisodeListPod: React.FC = () => {
  const [episodes, setEpisodes] = React.useState<EpisodeVm[]>([]);
  const [currentPage, setCurrentPage] = React.useState<number>(1);
  const [totalPages, setTotalPages] = React.useState<number>(1);
  const [searchTerm, setSearchTerm] = React.useState<string>("");

  const debouncedSearchTerm = useDebounce(searchTerm, 400);

  React.useEffect(() => {
    const apiPage = Math.floor(((currentPage - 1) * ITEMS_PER_PAGE) / 20) + 1;

    getEpisodeList(apiPage, debouncedSearchTerm)
      .then((response) => {
        const mappedEpisodes = mapEpisodeListFromApiToVm(response.results);
        const slicedEpisodes = mappedEpisodes.slice(0, ITEMS_PER_PAGE);
        setEpisodes(slicedEpisodes);

        const totalCount = response.info?.count ?? 0;
        const calculatedTotalPages = Math.ceil(totalCount / ITEMS_PER_PAGE);
        setTotalPages(calculatedTotalPages || 1);
      })
      .catch(() => {
        setEpisodes([]);
        setTotalPages(1);
      });
  }, [currentPage, debouncedSearchTerm]);

  const handleSearchChange = (term: string) => {
    setSearchTerm(term);
    setCurrentPage(1);
  };

  return (
    <EpisodeListComponent
      episodes={episodes}
      currentPage={currentPage}
      totalPages={totalPages}
      searchTerm={searchTerm}
      onSearchChange={handleSearchChange}
      onPageChange={setCurrentPage}
    />
  );
};
