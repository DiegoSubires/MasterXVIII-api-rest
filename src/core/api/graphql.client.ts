const GRAPHQL_URL = "https://rickandmortyapi.com/graphql";

interface GraphqlProps<Variables> {
  query: string;
  variables?: Variables;
}

export const graphqlClient = async <Response, Variables = unknown>(
  props: GraphqlProps<Variables>,
): Promise<Response> => {
  const { query, variables } = props;

  const response = await fetch(GRAPHQL_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      query,
      variables,
    }),
  });

  const { data, errors } = await response.json();

  if (errors) {
    console.error("GraphQL Errors:", errors);
    throw new Error("Error en la consulta GraphQL");
  }

  return data;
};
