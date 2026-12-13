import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack screenOptions={{headerStyle: 
                          { backgroundColor: "cornflowerblue"},
                            headerTintColor:"white",
                            headerShown: false}}>
      <Stack.Screen name="(tabs)"/>
    </Stack>
  )
}
