import Entypo from "@expo/vector-icons/Entypo";
import Feather from "@expo/vector-icons/Feather";
import Ionicons from "@expo/vector-icons/Ionicons";
import { router } from "expo-router";
import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";

const ChatHeader = () => {
  return (
    <View style={styles.container}>
      <View style={styles.mainContainer}>
        <View style={styles.nameContainer}>
          <Ionicons
            name="arrow-back-sharp"
            style={styles.backIcon}
            onPress={() => router.back()}
          />
          <Image
            source={require("@/src/assets/images/icon.png")}
            style={styles.image}
          />
          <Text style={styles.name}>Monirul</Text>
        </View>
        <View style={styles.actionButtonsContainer}>
          <Feather name="video" style={styles.backIcon} />
          <Ionicons name="call" style={styles.backIcon} />
          <Entypo name="dots-three-vertical" style={styles.backIcon} />
        </View>
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  nameContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  backIcon: {
    fontSize: 24,
  },
  image: {
    width: 44,
    height: 44,
    borderRadius: 24,
  },
  name: {
    fontSize: 16,
    fontWeight: "700",
    marginStart: 7,
  },
  mainContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  actionButtonsContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 20,
  },
});
export default ChatHeader;
