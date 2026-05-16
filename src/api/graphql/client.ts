/**
 * การตั้งค่า Apollo Client
 * 
 * ศูนย์กลาง GraphQL client พร้อม InMemoryCache, ใช้ cache-first policy
 * และ type policies สำหรับ normalized caching ของข้อมูล Pokemon
 */
import { ApolloClient, InMemoryCache, HttpLink } from "@apollo/client/core";

const GRAPHQL_ENDPOINT = "https://graphql-pokemon2.vercel.app/";

const httpLink = new HttpLink({
  uri: GRAPHQL_ENDPOINT,
});

export const apolloClient = new ApolloClient({
  link: httpLink,
  cache: new InMemoryCache({
    typePolicies: {
      Pokemon: {
        keyFields: ["id"],
        fields: {
          attacks: {
            merge: true,
          },
        },
      },
      Attack: {
        keyFields: false,
      },
    },
  }),
  defaultOptions: {
    watchQuery: {
      fetchPolicy: "cache-first",
    },
    query: {
      fetchPolicy: "cache-first",
    },
  },
});
