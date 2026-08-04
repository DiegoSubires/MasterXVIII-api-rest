import React from "react";
import { ApolloProvider } from "@apollo/client/react";
import { apolloClient } from "@/core/api/apollo.client";
import { AppRouter } from "@/core/router/router.component";

export const App: React.FC = () => {
  return (
    <ApolloProvider client={apolloClient}>
      <AppRouter />
    </ApolloProvider>
  );
};
