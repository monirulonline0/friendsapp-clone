import { useRouter } from "expo-router";
import React from "react";
import { ScrollView, StyleSheet, TouchableOpacity, View } from "react-native";
import { Appbar, Avatar, Divider, List } from "react-native-paper";
import { moderateScale } from "react-native-size-matters";

const SettingsScreen = () => {
  const router = useRouter();

  // Settings menu items data
  const settingsOptions = [
    {
      id: 1,
      title: "Account",
      description: "Security notifications, change number",
      icon: "key-variant",
    },
    {
      id: 2,
      title: "Privacy",
      description: "Block contacts, disappearing messages",
      icon: "lock-outline",
    },
    {
      id: 3,
      title: "Avatar",
      description: "Create, edit, profile photo",
      icon: "face-man-profile",
    },
    {
      id: 4,
      title: "Chats",
      description: "Theme, wallpapers, chat history",
      icon: "chat-outline",
    },
    {
      id: 5,
      title: "Notifications",
      description: "Message, group & call tones",
      icon: "bell-outline",
    },
    {
      id: 6,
      title: "Storage and data",
      description: "Network usage, auto-download",
      icon: "data-usage",
    },
    {
      id: 7,
      title: "App language",
      description: "English (phone's language)",
      icon: "earth",
    },
    {
      id: 8,
      title: "Help",
      description: "Help center, contact us, privacy policy",
      icon: "help-circle-outline",
    },
  ];

  return (
    <View style={styles.container}>
      {/* --- Header --- */}
      <Appbar.Header style={styles.header}>
        <Appbar.BackAction color="white" onPress={() => router.back()} />
        <Appbar.Content title="Settings" titleStyle={styles.headerTitle} />
      </Appbar.Header>

      <ScrollView>
        {/* --- Profile Section --- */}
        <TouchableOpacity activeOpacity={0.7} style={styles.profileSection}>
          <Avatar.Image
            size={moderateScale(60)}
            source={{ uri: "https://via.placeholder.com/150" }} // Apnar profile image link
          />
          <View style={styles.profileInfo}>
            <List.Item
              title="Your Name"
              description="Hey there! I am using WhatsApp."
              titleStyle={styles.profileName}
              descriptionStyle={styles.profileStatus}
            />
          </View>
          <List.Icon icon="qr-code" color="#008069" />
        </TouchableOpacity>

        <Divider />

        {/* --- Settings Options List --- */}
        {settingsOptions.map((item) => (
          <List.Item
            key={item.id}
            title={item.title}
            description={item.description}
            left={(props) => (
              <List.Icon {...props} icon={item.icon} color="#667781" />
            )}
            onPress={() => {
              // Ekhane click korle poroborti screen-e jabe (e.g., router.push('/privacy'))
              console.log(`${item.title} clicked`);
            }}
            titleStyle={styles.itemTitle}
            descriptionStyle={styles.itemDescription}
          />
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
  },
  header: {
    backgroundColor: "#008069", // WhatsApp Dark Green
  },
  headerTitle: {
    color: "white",
    fontSize: moderateScale(20),
  },
  profileSection: {
    flexDirection: "row",
    alignItems: "center",
    padding: moderateScale(16),
  },
  profileInfo: {
    flex: 1,
    marginLeft: moderateScale(10),
  },
  profileName: {
    fontSize: moderateScale(18),
    fontWeight: "bold",
  },
  profileStatus: {
    fontSize: moderateScale(14),
    color: "#667781",
  },
  itemTitle: {
    fontSize: moderateScale(16),
    color: "#000",
  },
  itemDescription: {
    fontSize: moderateScale(13),
    color: "#667781",
  },
});

export default SettingsScreen;
