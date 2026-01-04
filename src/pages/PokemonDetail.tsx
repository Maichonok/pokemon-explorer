import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getPokemonDetail } from "../services/api";
import { PokemonDetail as IPokemonDetail } from "../types";
import { ErrorView } from "../components/ErrorView";
import {
  Container,
  Card,
  CardMedia,
  CardContent,
  Typography,
  Button,
  Chip,
  Stack,
  Box,
  CircularProgress,
  SxProps,
  Theme,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";

const cardStyle: SxProps<Theme> = {
  borderRadius: 4,
  overflow: "visible",
  transition: "all 0.3s ease-in-out",
  "&:hover": {
    transform: "translateY(-8px)",
    boxShadow: "0 20px 40px rgba(0,0,0,0.2)",
  },
};

const imageContainerStyle: SxProps<Theme> = {
  bgcolor: "#f5f5f5",
  pt: 3,
  pb: 1,
  borderTopLeftRadius: 16,
  borderTopRightRadius: 16,
};

export const PokemonDetail: React.FC = () => {
  const { name } = useParams<{ name: string }>();
  const navigate = useNavigate();

  const [pokemon, setPokemon] = useState<IPokemonDetail | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchDetail = async () => {
      if (!name) return;

      setLoading(true);
      setError(null);

      try {
        const data = await getPokemonDetail(name);
        setPokemon(data);
      } catch (err) {
        console.error(err);
        setError(
          `Failed to load details for "${name}". Please check your connection.`
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDetail();
  }, [name]);

  if (loading) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        minHeight="80vh"
      >
        <CircularProgress size={60} />
      </Box>
    );
  }

  if (error) {
    return (
      <Container maxWidth="sm" sx={{ mt: 4 }}>
        <Button
          startIcon={<ArrowBackIcon />}
          onClick={() => navigate("/")}
          sx={{ mb: 2 }}
        >
          Back to List
        </Button>
        <ErrorView message={error} onRetry={() => window.location.reload()} />
      </Container>
    );
  }

  if (!pokemon) return null;

  const imageUrl =
    pokemon.sprites.other?.["official-artwork"].front_default ||
    pokemon.sprites.front_default ||
    "https://via.placeholder.com/300?text=No+Image";

  return (
    <Container maxWidth="sm" sx={{ py: 4 }}>
      <Button
        variant="outlined"
        startIcon={<ArrowBackIcon />}
        onClick={() => navigate(-1)}
        sx={{ mb: 3 }}
      >
        Back to List
      </Button>

      <Card elevation={4} sx={cardStyle}>
        <Box sx={imageContainerStyle}>
          <CardMedia
            component="img"
            height="350"
            image={imageUrl}
            alt={pokemon.name}
            sx={{ objectFit: "contain" }}
          />
        </Box>

        <CardContent sx={{ textAlign: "center", pt: 2 }}>
          <Typography
            variant="h3"
            component="h1"
            gutterBottom
            sx={{ textTransform: "capitalize", fontWeight: "bold" }}
          >
            {pokemon.name}
          </Typography>

          <Chip
            label={`#${pokemon.id}`}
            sx={{ mb: 3, fontSize: "1.1rem", fontWeight: "bold" }}
          />

          <Typography variant="h6" color="text.secondary" gutterBottom>
            Abilities
          </Typography>

          <Stack
            direction="row"
            spacing={1}
            justifyContent="center"
            flexWrap="wrap"
            useFlexGap
            sx={{ mt: 1 }}
          >
            {pokemon.abilities.map((item) => (
              <Chip
                key={item.ability.name}
                label={item.ability.name}
                color="primary"
                variant={item.is_hidden ? "outlined" : "filled"}
                sx={{ textTransform: "capitalize", m: 0.5 }}
              />
            ))}
          </Stack>
        </CardContent>
      </Card>
    </Container>
  );
};
