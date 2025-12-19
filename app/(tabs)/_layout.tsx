import React from 'react';
import { Tabs } from 'expo-router';
import { theme } from '@/src/styles';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarStyle: {
          display: 'none',
        },
        headerShown: false,
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Notes',
        }}
      />
    </Tabs>
  );
}
