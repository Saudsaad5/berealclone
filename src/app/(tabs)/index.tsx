import { Text, View, StyleSheet, TextInput, ActivityIndicator, Button } from "react-native";
import {Image} from "expo-image"
import { Link, useRoute, useRouter } from "expo-router";

export default function Index() {
  const router = useRouter();
  return (
    <View style={styles.container}>
      <Text style={styles.mainText}>Edit src/app/index.tsx to edit this screen.</Text>
      <TextInput placeholder="Email"/>
      <ActivityIndicator size={"large"}/>
      <Link href={"/about"}>Go to About Screen</Link>
      <Button title="Navigate" onPress={() => router.push("/about")}/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  mainText:{
    color: "red"
  }
});
