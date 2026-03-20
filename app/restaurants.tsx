import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  Pressable,
  Image,
  Linking
} from "react-native";

import * as Location from "expo-location";
import axios from "axios";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams } from "expo-router";

import ScreenHeader from "./components/ScreenHeader";
import { colors } from '../theme/colors';

export default function RestaurantsScreen() {

  const { filter } = useLocalSearchParams();

  const [restaurants, setRestaurants] = useState<any[]>([]);
  const [location, setLocation] = useState<any>(null);
  const [search, setSearch] = useState("");

  const [ratings, setRatings] = useState<{ [key: string]: number }>({});
  const [reviews, setReviews] = useState<{ [key: string]: string }>({});
  const [reviewInput, setReviewInput] = useState<{ [key: string]: string }>({});

  useEffect(() => {
    getUserLocation();
  }, []);

  async function getUserLocation() {

    const { status } = await Location.requestForegroundPermissionsAsync();

    if (status !== "granted") {
      alert("Location permission denied");
      return;
    }

    const loc = await Location.getCurrentPositionAsync({});
    setLocation(loc.coords);

    fetchNearbyRestaurants(loc.coords.latitude, loc.coords.longitude);
  }

  async function fetchNearbyRestaurants(lat: number, lng: number) {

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

  function getDistance(
    lat1: number,
    lon1: number,
    lat2: number,
    lon2: number
  ) {

    const R = 6371;

    const dLat = (lat2 - lat1) * (Math.PI / 180);
    const dLon = (lon2 - lon1) * (Math.PI / 180);

    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1 * (Math.PI / 180)) *
      Math.cos(lat2 * (Math.PI / 180)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    return R * c;
  }

  let filteredData = restaurants;

  if (filter === "open") {
    filteredData = restaurants.filter(r => r.tags?.opening_hours);
  }

  if (search) {
    filteredData = filteredData.filter(item =>
      (item.tags?.name || "")
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }

  

  if (location) {

    filteredData = [...filteredData].sort((a, b) => {

      const distanceA = getDistance(
        location.latitude,
        location.longitude,
        a.lat,
        a.lon
      );

      const distanceB = getDistance(
        location.latitude,
        location.longitude,
        b.lat,
        b.lon
      );

      return distanceA - distanceB;

    });

  }

  if (!restaurants.length) {

    return (
      <View style={styles.loading}>
        <Text>Loading nearby restaurants...</Text>
      </View>
    );

  }

  return (

    <View style={styles.container}>

      <ScreenHeader title="Nearby Restaurants" />

      <TextInput
        placeholder="Search restaurant..."
        placeholderTextColor={colors.muted}
        style={styles.search}
        value={search}
        onChangeText={setSearch}
      />

      <FlatList
        data={filteredData}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={{ padding: 16, paddingBottom: 100 }}

        renderItem={({ item }) => {

          const distance =
            location &&
            getDistance(
              location.latitude,
              location.longitude,
              item.lat,
              item.lon
            );

          return (

            <View style={styles.card}>

              <Image
              source={{
              uri: `https://source.unsplash.com/600x400/?restaurant,food,${encodeURIComponent(
              item.tags?.name || "restaurant"
              )}`
                 }}
  style={styles.mapPreview}
/>

              <Text style={styles.name}>
                {item.tags?.name || "Restaurant"}
              </Text>

              <Text style={styles.city}>
                📍 {distance ? `${distance.toFixed(1)} km away` : ""}
              </Text>

              <View style={styles.starRow}>

                {[1,2,3,4,5].map(star => (

                  <Ionicons
                    key={star}
                    name={
                      star <= (ratings[item.id] || 0)
                        ? "star"
                        : "star-outline"
                    }
                    size={22}
                    color="#FFD700"
                    onPress={() =>
                      setRatings({
                        ...ratings,
                        [item.id]: star
                      })
                    }
                  />

                ))}

              </View>

              <TextInput
                placeholder="Write review..."
                placeholderTextColor={colors.muted}
                style={styles.reviewInput}
                value={reviewInput[item.id] || ""}
                onChangeText={(text) =>
                  setReviewInput({
                    ...reviewInput,
                    [item.id]: text
                  })
                }
              />

              <Pressable
                style={styles.reviewButton}
                onPress={() => {

                  setReviews({
                    ...reviews,
                    [item.id]: reviewInput[item.id]
                  });

                  setReviewInput({
                    ...reviewInput,
                    [item.id]: ""
                  });

                }}
              >
                <Text style={{ color: "white" }}>Submit Review</Text>
              </Pressable>

              {reviews[item.id] &&
                <Text style={styles.reviewText}>
                  Review: {reviews[item.id]}
                </Text>
              }

              <Pressable
                style={styles.navigateButton}
                onPress={() =>
                  Linking.openURL(
                    `https://www.google.com/maps/dir/?api=1&destination=${item.lat},${item.lon}`
                  )
                }
              >
                <Text style={{ color: "white" }}>Navigate</Text>
              </Pressable>

            </View>

          );

        }}

      />

    </View>

  );

}

const styles = StyleSheet.create({

  container:{
    flex:1,
    backgroundColor:colors.bg
  },

  loading:{
    flex:1,
    justifyContent:"center",
    alignItems:"center"
  },

  search:{
    backgroundColor:colors.card,
    marginHorizontal:16,
    marginTop:10,
    borderRadius:12,
    padding:12,
    color:colors.text
  },

  card:{
    backgroundColor:colors.card,
    padding:18,
    borderRadius:18,
    marginBottom:16
  },

  mapPreview:{
    width:"100%",
    height:140,
    borderRadius:12,
    marginBottom:10
  },

  name:{
    color:colors.text,
    fontSize:18,
    fontWeight:"700"
  },

  city:{
    color:colors.muted,
    marginVertical:4
  },

  starRow:{
    flexDirection:"row",
    marginTop:8
  },

  reviewInput:{
    backgroundColor:colors.bg,
    marginTop:10,
    padding:8,
    borderRadius:8,
    color:colors.text
  },

  reviewButton:{
    backgroundColor:colors.primary,
    padding:10,
    borderRadius:8,
    marginTop:8,
    alignItems:"center"
  },

  navigateButton:{
    backgroundColor:"#2E86DE",
    padding:10,
    borderRadius:8,
    marginTop:8,
    alignItems:"center"
  },

  reviewText:{
    color:colors.text,
    marginTop:6,
    fontStyle:"italic"
  }

});