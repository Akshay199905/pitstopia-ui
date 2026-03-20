import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Pressable,
  Linking
} from "react-native";

import * as Location from "expo-location";
import axios from "axios";

import ScreenHeader from "./components/ScreenHeader";
import { colors } from "../theme/colors";

export default function WashroomsScreen() {

  const [places,setPlaces] = useState<any[]>([]);
  const [location,setLocation] = useState<any>(null);

  useEffect(()=>{
    getLocation();
  },[]);

  async function getLocation(){

    const {status} = await Location.requestForegroundPermissionsAsync();

    if(status !== "granted"){
      alert("Location permission denied");
      return;
    }

    const loc = await Location.getCurrentPositionAsync({});
    setLocation(loc.coords);

    fetchPlaces(loc.coords.latitude,loc.coords.longitude);
  }

  async function fetchPlaces(lat:number,lng:number){

    const query = `
      [out:json];
      node["amenity"="restaurant"](around:1500,${lat},${lng});
      out;
    `;

    try{

      const response = await axios.post(
        "https://overpass-api.de/api/interpreter",
        query,
        {headers:{"Content-Type":"text/plain"}}
      );

      setPlaces(response.data.elements);

    }catch(error){
      console.log(error);
    }
  }

  if(!places.length){

    return(
      <View style={{flex:1,justifyContent:"center",alignItems:"center"}}>
        <Text>Loading nearby washrooms...</Text>
      </View>
    )

  }

  return(

    <View style={styles.container}>

      <ScreenHeader title="Nearby Washrooms"/>

      <FlatList
        data={places}
        keyExtractor={(item)=>item.id.toString()}
        contentContainerStyle={{padding:16}}

        renderItem={({item})=>(

          <View style={styles.card}>

            <Text style={styles.name}>
              {item.tags?.name || "Public Facility"}
            </Text>

            <Pressable
              style={styles.navigate}
              onPress={()=>Linking.openURL(
                `https://www.google.com/maps/dir/?api=1&destination=${item.lat},${item.lon}`
              )}
            >
              <Text style={{color:"white"}}>Navigate</Text>
            </Pressable>

          </View>

        )}
      />

    </View>

  )

}

const styles = StyleSheet.create({

container:{
flex:1,
backgroundColor:colors.bg
},

card:{
backgroundColor:colors.card,
padding:18,
borderRadius:16,
marginBottom:12
},

name:{
color:colors.text,
fontSize:16,
fontWeight:"700"
},

navigate:{
backgroundColor:"#2E86DE",
padding:10,
borderRadius:8,
marginTop:8,
alignItems:"center"
}

});