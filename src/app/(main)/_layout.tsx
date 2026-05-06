import { Stack } from "expo-router";
import React from "react";
import { PaperProvider } from "react-native-paper";

const MainStack = () => {
  return (
    <PaperProvider>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
      </Stack>
    </PaperProvider>
  );
};

export default MainStack;
