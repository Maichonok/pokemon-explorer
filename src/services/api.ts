import axios from "axios";
import { PokemonListResponse, PokemonDetail } from "../types/index";

const API_URL = "https://pokeapi.co/api/v2";

export const getPokemonList = async (
  limit: number = 20,
  offset: number = 0
) => {
  const response = await axios.get<PokemonListResponse>(`${API_URL}/pokemon`, {
    params: { limit, offset },
  });
  return response.data;
};

export const getPokemonDetail = async (name: string) => {
  const response = await axios.get<PokemonDetail>(`${API_URL}/pokemon/${name}`);
  return response.data;
};
