import type {
  CharacterApi,
  CharacterResponseApi,
  GetCharactersGraphQLResponse,
  GetCharactersGraphQLVariables,
} from "./character-list.api-model";
import { apiClient } from "@/core/api/axios-client";
import { graphqlClient } from "@/core/api/graphql.client";

// ==========================================
// 1. MÉTODO REST (AXIOS)
// ==========================================

// Obtener la lista de personajes
export const getCharacterListRest = async (
  page: number = 1,
  name: string = "",
): Promise<CharacterResponseApi> => {
  const { data } = await apiClient.get<CharacterResponseApi>("/character", {
    params: { page, name },
  });
  return data;
};

// Obtener un personaje por su ID (para el pod de detalle)
export const getCharacterDetail = async (id: string): Promise<CharacterApi> => {
  const { data } = await apiClient.get<CharacterApi>(`/character/${id}`);
  return data;
};

// ==========================================
// 2. MÉTODO GRAPHQL (FETCH NATIVO)
// ==========================================

export const getCharacterListGraphQL = async (
  page: number = 1,
  name: string = "",
): Promise<CharacterResponseApi> => {
  const query = `
    query($page: Int, $name: String) {
      characters(page: $page, filter: { name: $name }) {
        info {
          count
          pages
          next
          prev
        }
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

  const data = await graphqlClient<
    GetCharactersGraphQLResponse,
    GetCharactersGraphQLVariables
  >({
    query,
    variables: { page, name },
  });

  return data.characters;
};

// --- Exportación por defecto/principal utilizada por el Pod ---
export const getCharacterList = getCharacterListGraphQL;
