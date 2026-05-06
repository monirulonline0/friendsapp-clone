import Entypo from "@expo/vector-icons/Entypo";
import Feather from "@expo/vector-icons/Feather";
import Ionicons from "@expo/vector-icons/Ionicons";
import { router } from "expo-router";
import React, { useState } from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Divider, Menu } from "react-native-paper"; // Menu import korun

interface ChatHeaderProps {
  userName?: string;
  userImage?: string;
  userId?: string;
}

const ChatHeader = ({ userName, userImage, userId }: ChatHeaderProps) => {
  const [visible, setVisible] = useState(false);

  const openMenu = () => setVisible(true);
  const closeMenu = () => setVisible(false);

  // User details-e jaoar function
  const handleProfilePress = () => {
    router.push({
      pathname: "/(main)/user-details",
      params: { userName, userImage, userId },
    } as any);
  };

  return (
    <View style={styles.container}>
      <View style={styles.mainContainer}>
        {/* Profile Click Area */}
        <TouchableOpacity
          style={styles.nameContainer}
          onPress={handleProfilePress}
          activeOpacity={0.7}
        >
          <Ionicons
            name="arrow-back-sharp"
            style={styles.backIcon}
            onPress={() => router.back()}
          />
          <Image
            source={
              userImage
                ? { uri: userImage }
                : require("@/src/assets/images/icon.png")
            }
            style={styles.image}
          />
          <View>
            <Text style={styles.name}>{userName || "User"}</Text>
            <Text style={styles.status}>online</Text>
          </View>
        </TouchableOpacity>

        <View style={styles.actionButtonsContainer}>
          <Feather name="video" style={styles.backIcon} />
          <Ionicons name="call" style={styles.backIcon} />

          {/* WhatsApp Style 3-dot Menu */}
          <Menu
            visible={visible}
            onDismiss={closeMenu}
            anchor={
              <TouchableOpacity onPress={openMenu}>
                <Entypo name="dots-three-vertical" style={styles.backIcon} />
              </TouchableOpacity>
            }
            contentStyle={styles.menuItemStyle}
          >
            <Menu.Item
              onPress={() => {
                closeMenu(); // Prothome menu bondho hobe
                handleProfilePress(); // Tarpor profile-e niye jabe (ei function-ti upore toiri kora ache)
              }}
              title="View contact"
            />
            <Menu.Item onPress={() => {}} title="Media, links, and docs" />
            <Menu.Item onPress={() => {}} title="Search" />
            <Menu.Item onPress={() => {}} title="Mute notifications" />
            <Menu.Item onPress={() => {}} title="Disappearing messages" />
            <Menu.Item onPress={() => {}} title="Wallpaper" />
            <Divider />
            <Menu.Item onPress={() => {}} title="More" />
          </Menu>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 15,
    paddingVertical: 8,
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 0.5,
    borderBottomColor: "#ccc",
  },
  mainContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  nameContainer: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  backIcon: {
    fontSize: 22,
    padding: 5,
  },
  image: {
    width: 38,
    height: 38,
    borderRadius: 19,
    marginHorizontal: 5,
  },
  name: {
    fontSize: 16,
    fontWeight: "700",
  },
  status: {
    fontSize: 11,
    color: "#008069",
  },
  actionButtonsContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  menuItemStyle: {
    backgroundColor: "white",
    marginTop: 35,
  },
});

export default ChatHeader;
