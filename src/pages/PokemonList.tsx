import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getPokemonList } from "../services/api";
import { PokemonListResult } from "../types";
import { ErrorView } from "../components/ErrorView";
import {
  Container,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Pagination,
  Typography,
  CircularProgress,
  Box,
  Avatar,
} from "@mui/material";

const itemStyle = {
  border: "1px solid #e0e0e0",
  borderRadius: 2,
  transition: "all 0.3s ease-in-out",
  "&:hover": {
    transform: "translateY(-4px)",
    boxShadow: "0 12px 20px rgba(0,0,0,0.1)",
    borderColor: "#1976d2",
    backgroundColor: "#f5f9ff",
  },
};

export const PokemonList: React.FC = () => {
  const [pokemons, setPokemons] = useState<PokemonListResult[]>([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [totalCount, setTotalCount] = useState(0);

  const LIMIT = 20;

  const getPokemonID = (url: string) => {
    // https://pokeapi.co/api/v2/pokemon/1/
    const parts = url.split("/").filter(Boolean);
    return parts[parts.length - 1];
  };

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      const offset = (page - 1) * LIMIT;
      const data = await getPokemonList(LIMIT, offset);
      setPokemons(data.results);
      setTotalCount(data.count);
    } catch (error) {
      console.error("Failed to fetch", error);
      setError("Failed to load Pokémon list. Please check your connection.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [page]);

  if (error) {
    return <ErrorView message={error} onRetry={fetchData} />;
  }

  return (
    <Container maxWidth="md" sx={{ mt: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Pokémon Explorer
      </Typography>

      {loading ? (
        <Box display="flex" justifyContent="center" mt={4}>
          <CircularProgress />
        </Box>
      ) : (
        <>
          <List>
            {pokemons.map((p) => {
              const id = getPokemonID(p.url);

              return (
                <ListItem key={p.name} disablePadding sx={{ mb: 2 }}>
                  <ListItemButton
                    component={Link}
                    to={`/pokemon/${p.name}`}
                    sx={itemStyle}
                  >
                    <Avatar
                      sx={{
                        mr: 2,
                        width: 40,
                        height: 40,
                        fontSize: "0.8rem",
                        color: "#616161",
                        bgcolor: "#f5f5f5",
                        fontWeight: "bold",
                      }}
                    >
                      {id}
                    </Avatar>

                    <ListItemText
                      primary={p.name.toUpperCase()}
                      primaryTypographyProps={{
                        fontWeight: "bold",
                        color: "#333",
                      }}
                    />
                  </ListItemButton>
                </ListItem>
              );
            })}
          </List>

          <Pagination
            count={Math.ceil(totalCount / LIMIT)}
            page={page}
            onChange={(_, value) => setPage(value)}
            sx={{ mt: 2, mb: 4, display: "flex", justifyContent: "center" }}
          />
        </>
      )}
    </Container>
  );
};
