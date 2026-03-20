import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, FlatList } from "react-native";
import { useRouter } from "expo-router";

import Header from "../components/Header";
import StatsCard from "../components/StatsCard";
import ActionCard from "../components/ActionCard";
import ServiceCard from "../components/ServiceCard";

import { colors } from "../../theme/colors";

import * as Location from "expo-location";
import axios from "axios";

export default function HomeScreen() {

  const router = useRouter();

  const [restaurants, setRestaurants] = useState<any[]>([]);

  useEffect(() => {
    getLocation();
  }, []);

  async function getLocation() {

    const { status } = await Location.requestForegroundPermissionsAsync();

    if (status !== "granted") {
      return;
    }

    const loc = await Location.getCurrentPositionAsync({});

    fetchRestaurants(loc.coords.latitude, loc.coords.longitude);
  }

  async function fetchRestaurants(lat: number, lng: number) {

    const query = `
      [out:json];
      node["amenity"="restaurant"](around:1500,${lat},${lng});
      out;
    `;

    try {

      const response = await axios.post(
        "https://overpass-api.de/api/interpreter",
        query,
        { headers: { "Content-Type": "text/plain" } }
      );

      setRestaurants(response.data.elements);

    } catch (error) {
      console.log(error);
    }
  }

  const totalStops = restaurants.length;
  const openStops = restaurants.filter(r => r.tags?.opening_hours).length;

  return (
    <FlatList
      data={restaurants.slice(0,5)}
      keyExtractor={(item) => item.id.toString()}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.container}

      ListHeaderComponent={
        <View>

          <Header />

          {/* Stats */}
          <View style={styles.statsRow}>

            <StatsCard
              value={String(totalStops)}
              label="Total Stops"
              onPress={() =>
                router.push({
                  pathname: "/restaurants",
                  params: { filter: "all" }
                })
              }
            />

            <StatsCard
              value={String(openStops)}
              label="Open Now"
              onPress={() =>
                router.push({
                  pathname: "/restaurants",
                  params: { filter: "open" }
                })
              }
            />

            <StatsCard
              value="4.0"
              label="Avg Rating"
              onPress={() => router.push("/restaurants")}
            />

          </View>

          {/* Favorites / Recent */}
          <View style={styles.actionsRow}>

            <ActionCard
              title="Favorites"
              subtitle="Saved places"
              icon="heart-outline"
              onPress={() => router.push("/favorites")}
            />

            <ActionCard
              title="Recent"
              subtitle="Your history"
              icon="time-outline"
              onPress={() => router.push("/recent")}
            />

          </View>

          {/* Services */}
          <Text style={styles.section}>Our Services</Text>

          <View style={styles.servicesRow}>

            <ServiceCard
              title="Restaurants"
              subtitle="Tap here to explore"
              items={restaurants.slice(0,2).map(r => r.tags?.name || "Restaurant")}
              onPress={() => router.push("/restaurants")}
            />

            <ServiceCard
              title="Washrooms"
              subtitle="Nearby facilities"
              items={["Public Toilet", "Rest Stop"]}
              onPress={() => router.push("/washrooms")}
            />

          </View>

          <Text style={styles.section}>Nearby Restaurants</Text>

        </View>
      }

      renderItem={({ item }) => (

        <View style={styles.featuredCard}>

          <Text style={styles.featuredName}>
            {item.tags?.name || "Restaurant"}
          </Text>

          <Text style={styles.featuredPlace}>
            📍 Nearby location
          </Text>

        </View>

      )}

      ListFooterComponent={<View style={{height:100}}/>}
    />
  );
}

const styles = StyleSheet.create({

  container:{
    backgroundColor:colors.bg,
    padding:16
  },

  statsRow:{
    flexDirection:"row",
    justifyContent:"space-between",
    marginVertical:20
  },

  actionsRow:{
    flexDirection:"row",
    justifyContent:"space-between",
    marginBottom:24
  },

  servicesRow:{
    flexDirection:"row",
    justifyContent:"space-between"
  },

  section:{
    color:colors.text,
    fontSize:22,
    fontWeight:"700",
    marginVertical:16
  },

  featuredCard:{
    backgroundColor:colors.card,
    padding:18,
    borderRadius:18,
    marginBottom:12
  },

  featuredName:{
    color:colors.text,
    fontWeight:"700",
    fontSize:16
  },

  featuredPlace:{
    color:colors.muted,
    marginVertical:4
  }

});