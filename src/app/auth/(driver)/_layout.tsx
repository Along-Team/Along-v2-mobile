import { Stack, useFocusEffect } from "expo-router";
import { StatusBar } from "expo-status-bar";
import * as SystemUI from "expo-system-ui";
import React from "react";
import { SafeAreaProvider } from "react-native-safe-area-context";

export default function DriverAuthLayout() {
  useFocusEffect(() => {
    SystemUI.setBackgroundColorAsync("#fafafa");
  });

  return (
    <SafeAreaProvider>
      <Stack>
        <Stack.Screen name="create-account" options={{ headerShown: false }} />
        <Stack.Screen
          name="create-account-otp"
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="create-account-profile-picture"
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="create-account-vehicle-information"
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="create-account-license-and-registration"
          options={{ headerShown: false }}
        />
      </Stack>
      <StatusBar />
    </SafeAreaProvider>
  );
}
