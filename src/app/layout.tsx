import type { Metadata } from "next";
import "./globals.css";
import ApolloProvider from "@/components/providers/ApolloProvider";

export const metadata: Metadata = {
  title: "Search Pokémon FM Tech",
  description:
    "A premium Pokédex application built with Next.js, TypeScript, GraphQL and Apollo Client. Search for Pokémon, view stats, attacks, and evolution chains.",
  keywords: ["Pokemon", "Pokedex", "GraphQL", "Next.js", "Apollo Client"],
  openGraph: {
    title: "Search Pokémon FM Tech",
    description: "Search for any Pokémon and explore detailed information",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <ApolloProvider>{children}</ApolloProvider>
      </body>
    </html>
  );
}
