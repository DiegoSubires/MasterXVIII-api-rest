import type { LocationApi } from "./api/location-list.api-model";
import type { LocationVm } from "./location-list.vm";

export const mapLocationFromApiToVm = (location: LocationApi): LocationVm => ({
  id: location.id.toString(),
  name: location.name ?? "Desconocido",
  type: location.type || "N/A",
  dimension: location.dimension || "Desconocida",
});

export const mapLocationListFromApiToVm = (
  locations: LocationApi[],
): LocationVm[] =>
  Array.isArray(locations) ? locations.map(mapLocationFromApiToVm) : [];
