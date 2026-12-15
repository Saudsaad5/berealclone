import { Text, View, StyleSheet } from "react-native";
import {
  Button,
  Host,
  VStack,
  ColorPicker
} from "@expo/ui/swift-ui";
import { useState } from "react";

export default function ColorPickerIOS() {
    const [color, setColor] = useState("#ff6347")
  return (
    <View style={styles.container}>
      <Text>Profile Screen</Text>
      <Host>
        <ColorPicker 
            selection={color}
            onSelectionChange={setColor}
            >
                
            </ColorPicker>
      </Host>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  sheet: {
    height: 500,
    padding: 24,
  },
});