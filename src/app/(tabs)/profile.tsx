import { useState } from "react";
import { Platform, StyleSheet, Text, View } from "react-native";
import {
  BottomSheet,
  Button,
  Host,
  RNHostView,
  VStack,
} from "@expo/ui/swift-ui";
import ColorPickerIOS from "../../components/color-picker.ios";

export default function Profile() {
  const [isOpened, setIsOpened] = useState(false);

  return (
    <View style={styles.container}>
      <Text>Profile Screen</Text>

      {Platform.OS === "ios" && <ColorPickerIOS />}

      <Host matchContents>
        <VStack>
          <Button label="Open Bottom Sheet" onPress={() => setIsOpened(true)} />
          <BottomSheet
            isPresented={isOpened}
            onIsPresentedChange={setIsOpened}
            fitToContents
          >
            <RNHostView matchContents>
              <View style={styles.sheet}>
                <Text>Hello Everyone</Text>
              </View>
            </RNHostView>
          </BottomSheet>
        </VStack>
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