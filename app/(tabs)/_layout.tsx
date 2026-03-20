import { Tabs } from 'expo-router';
import { colors } from '../../theme/colors';
import BottomIcon from '../components/BottomIcon';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: {
          backgroundColor: colors.card,
          height: 80,
          borderRadius: 40,
          marginHorizontal: 16,
          marginBottom: 12,
          position: 'absolute',
          borderTopWidth: 0,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          tabBarIcon: ({ focused }) => (
            <BottomIcon name="home" focused={focused} />
          ),
        }}
      />

      <Tabs.Screen
        name="explore"
        options={{
          tabBarIcon: ({ focused }) => (
            <BottomIcon name="search" focused={focused} />
          ),
        }}
      />

      <Tabs.Screen
        name="map"
        options={{
          tabBarIcon: ({ focused }) => (
            <BottomIcon name="location-outline" focused={focused} />
          ),
        }}
      />

      <Tabs.Screen
        name="verify"
        options={{
          tabBarIcon: ({ focused }) => (
            <BottomIcon name="checkmark-circle-outline" focused={focused} />
          ),
        }}
      />

      <Tabs.Screen
        name="profile"
        options={{
          tabBarIcon: ({ focused }) => (
            <BottomIcon name="person-outline" focused={focused} />
          ),
        }}
      />
    </Tabs>
  );
}
