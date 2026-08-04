import axios from "axios";
import { graphqlClient } from "@/core/api/graphql.client";
import type { CharacterDetailApi } from "./character-detail.api-model";
import { gql, type TypedDocumentNode } from "@apollo/client/core/index.js";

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

// ==========================================
// 3. MÉTODO GRAPHQL (APOLLO CLIENT - TYPED DOCUMENT NODE)
// ==========================================
export const getCharacterGraphQLApollo: TypedDocumentNode<
  GetCharacterGraphQLResponse,
  GetCharacterVariables
> = gql`
  query GetCharacterDetail($id: ID!) {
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

// Helper para combinar los datos obtenidos de Apollo con el `bestSentence` local de json-server
export const getLocalBestSentence = async (id: string): Promise<string> => {
  try {
    const localResponse = await axios.get<CharacterDetailApi>(
      `${REST_URL}/${id}`,
      { validateStatus: (status) => status < 500 },
    );

    if (localResponse.status === 404) {
      return "";
    }

    return localResponse.data?.bestSentence ?? "";
  } catch {
    return "";
  }
};

// Seleccionamos GraphQL como exportación principal de lectura
export const getCharacter = getCharacterGraphQL;

// ==========================================
// 4. GUARDADO LOCAL (PUT REST)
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
