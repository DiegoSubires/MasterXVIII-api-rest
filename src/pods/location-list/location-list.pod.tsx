import React from "react";
import { getLocationList } from "./api/location-list.api";
import type { LocationVm } from "./location-list.vm";
import { mapLocationListFromApiToVm } from "./location-list.mapper";
import { LocationListComponent } from "./location-list.component";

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

export const LocationListPod: React.FC = () => {
  const [locations, setLocations] = React.useState<LocationVm[]>([]);
  const [currentPage, setCurrentPage] = React.useState<number>(1);
  const [totalPages, setTotalPages] = React.useState<number>(1);
  const [searchTerm, setSearchTerm] = React.useState<string>("");

  const debouncedSearchTerm = useDebounce(searchTerm, 400);

  React.useEffect(() => {
    const apiPage = Math.floor(((currentPage - 1) * ITEMS_PER_PAGE) / 20) + 1;

    getLocationList(apiPage, debouncedSearchTerm)
      .then((response) => {
        const mappedLocations = mapLocationListFromApiToVm(response.results);
        const slicedLocations = mappedLocations.slice(0, ITEMS_PER_PAGE);
        setLocations(slicedLocations);

        const totalCount = response.info?.count ?? 0;
        const calculatedTotalPages = Math.ceil(totalCount / ITEMS_PER_PAGE);
        setTotalPages(calculatedTotalPages || 1);
      })
      .catch(() => {
        setLocations([]);
        setTotalPages(1);
      });
  }, [currentPage, debouncedSearchTerm]);

  const handleSearchChange = (term: string) => {
    setSearchTerm(term);
    setCurrentPage(1);
  };

  return (
    <LocationListComponent
      locations={locations}
      currentPage={currentPage}
      totalPages={totalPages}
      searchTerm={searchTerm}
      onSearchChange={handleSearchChange}
      onPageChange={setCurrentPage}
    />
  );
};
