import React, { useEffect, useState } from "react";
import { View, StyleSheet } from "react-native";

import MapView, { Marker } from "react-native-maps";
import * as Location from "expo-location";
import axios from "axios";

export default function MapScreen() {

  const [location, setLocation] = useState<any>(null);
  const [restaurants, setRestaurants] = useState<any[]>([]);

  useEffect(() => {
    getLocation();
  }, []);

  async function getLocation() {

    const { status } = await Location.requestForegroundPermissionsAsync();

    if (status !== "granted") {
      alert("Location permission denied");
      return;
    }

    const loc = await Location.getCurrentPositionAsync({});
    setLocation(loc.coords);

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

  if (!location) return null;

  return (

    <View style={{ flex: 1 }}>

      <MapView
        style={StyleSheet.absoluteFillObject}
        initialRegion={{
          latitude: location.latitude,
          longitude: location.longitude,
          latitudeDelta: 0.02,
          longitudeDelta: 0.02
        }}
      >

        {restaurants.map((r) => (

          <Marker
            key={r.id}
            coordinate={{
              latitude: r.lat,
              longitude: r.lon
            }}
            title={r.tags?.name || "Restaurant"}
          />

        ))}

      </MapView>

    </View>

  );
}