import axios from "axios";
import { graphqlClient } from "@/core/api/graphql.client";
import type { CharacterDetailApi } from "./character-detail.api-model";

const REST_URL = "http://localhost:3000/characters";

// ==========================================
// 1. MÉTODO REST (AXIOS)
// ==========================================
export const getCharacterRest = async (
  id: string,
): Promise<CharacterDetailApi> => {
  const { data } = await axios.get<CharacterDetailApi>(`${REST_URL}/${id}`);
  return data;
};

// ==========================================
// 2. MÉTODO GRAPHQL (FETCH COMBINADO CON BESTSENTENCE LOCAL)
// ==========================================
interface GetCharacterGraphQLResponse {
  character: CharacterDetailApi;
}

interface GetCharacterVariables {
  id: string;
}

export const getCharacterGraphQL = async (
  id: string,
): Promise<CharacterDetailApi> => {
  const query = `
    query($id: ID!) {
      character(id: $id) {
        id
        name
        status
        species
        type
        gender
        origin {
          name
        }
        location {
          name
        }
        image
        episode {
          id
        }
      }
    }
  `;

  // A) Traer los datos principales del personaje desde GraphQL
  const data = await graphqlClient<
    GetCharacterGraphQLResponse,
    GetCharacterVariables
  >({
    query,
    variables: { id },
  });

  // B) Intentar recuperar la frase célebre guardada en el json-server local
  try {
    const localResponse = await axios.get<CharacterDetailApi>(
      `${REST_URL}/${id}`,
    );
    data.character.bestSentence = localResponse.data?.bestSentence ?? "";
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 404) {
      data.character.bestSentence = "";
    } else {
      console.error("Error al conectar con json-server local:", error);
      data.character.bestSentence = "";
    }
  }

  return data.character;
};

// Seleccionamos GraphQL como exportación principal de lectura
export const getCharacter = getCharacterGraphQL;

// ==========================================
// 3. GUARDADO LOCAL (PUT REST)
// ==========================================
export const saveCharacter = async (
  character: CharacterDetailApi,
): Promise<boolean> => {
  // Guardamos o actualizamos de forma limpia la frase célebre en el servidor local
  await axios
    .patch(`${REST_URL}/${character.id}`, {
      id: character.id,
      bestSentence: character.bestSentence,
    })
    .catch(async (error) => {
      // Si el personaje no existe en json-server (404 al hacer PATCH), hacemos POST
      if (axios.isAxiosError(error) && error.response?.status === 404) {
        await axios.post(REST_URL, {
          id: character.id,
          bestSentence: character.bestSentence,
        });
      } else {
        throw error;
      }
    });

  return true;
};
