import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function Home() {
  const [search, setSearch] = useState("pikachu");
  const [pokemon, setPokemon] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchPokemon = async (name: string) => {
    const cleanName = name.toLowerCase().trim();

    if (!cleanName) {
      alert("Escribí un nombre de Pokémon");
      return;
    }

    try {
      setLoading(true);
      setPokemon(null);

      const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${cleanName}`);

      if (!res.ok) {
        throw new Error("Pokémon no encontrado");
      }

      const data: Pokemon = await res.json();
      setPokemon(data);
    } catch {
      alert("No se encontró el Pokémon");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPokemon("pikachu");
  }, []);

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Pokédex 🔥</Text>

      <TextInput
        style={styles.input}
        value={search}
        onChangeText={setSearch}
        placeholder="Ej: pikachu"
      />

      <TouchableOpacity
        style={styles.button}
        onPress={() => fetchPokemon(search)}
      >
        <Text style={{ color: "#fff" }}>Buscar</Text>
      </TouchableOpacity>

      {loading && <ActivityIndicator style={{ marginTop: 20 }} />}

      {pokemon && !loading && (
        <View style={styles.card}>
          <Image
            source={{
              uri:
                pokemon.sprites.other["official-artwork"].front_default ||
                pokemon.sprites.front_default,
            }}
            style={{ width: 200, height: 200 }}
          />

          <Text style={styles.name}>{pokemon.name}</Text>

          <Text>ID: {pokemon.id}</Text>
          <Text>Peso: {pokemon.weight}</Text>
          <Text>Altura: {pokemon.height}</Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    marginTop: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
  },
  input: {
    borderWidth: 1,
    padding: 10,
    marginTop: 20,
    borderRadius: 10,
  },
  button: {
    backgroundColor: "black",
    padding: 12,
    marginTop: 10,
    borderRadius: 10,
    alignItems: "center",
  },
  card: {
    alignItems: "center",
    marginTop: 30,
  },
  name: {
    fontSize: 22,
    fontWeight: "bold",
  },
});
