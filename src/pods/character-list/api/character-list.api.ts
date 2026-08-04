import type {
  CharacterApi,
  CharacterResponseApi,
} from "./character-list.api-model";
import { apiClient } from "@/core/api/axios-client";
import { graphqlClient } from "@/core/api/graphql.client";

// --- Implementación mediante REST API (Axios) ---
// Obtener la lista de personajes
export const getCharacterListRest = async (): Promise<CharacterApi[]> => {
  const { data } = await apiClient.get<CharacterResponseApi>("/character");
  return data.results; // Devuelve directamente el array 'results'
};

// Obtener un personaje por su ID (para el pod de detalle)
export const getCharacterDetail = async (id: string): Promise<CharacterApi> => {
  const { data } = await apiClient.get<CharacterApi>(`/character/${id}`);
  return data;
};

// --- Implementación mediante GraphQL (Fetch nativo) ---
interface GetCharactersGraphQLResponse {
  characters: {
    results: CharacterApi[];
  };
}

export const getCharacterListGraphQL = async (): Promise<CharacterApi[]> => {
  const query = `
    query {
      characters {
        results {
          id
          name
          status
          species
          image
        }
      }
    }
  `;
  const data = await graphqlClient<GetCharactersGraphQLResponse>({ query });
  return data.characters.results;
};

// --- Exportación por defecto/principal utilizada por el Pod ---
export const getCharacterList = getCharacterListGraphQL;
