import { useRouter } from "expo-router";
import React from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { Appbar, Avatar, List } from "react-native-paper";

// Fake Contact Data
const CONTACTS = [
  {
    id: "1",
    name: "Monirul Islam",
    status: "Available",
    image: "https://viaplaceholder.com/150",
  },
  {
    id: "2",
    name: "Arif Khan",
    status: "Hey there! I am using WhatsApp.",
    image: "https://viaplaceholder.com/150",
  },
  {
    id: "3",
    name: "Sumi Akter",
    status: "Busy",
    image: "https://viaplaceholder.com/150",
  },
];

const NewChatScreen = () => {
  const router = useRouter();

  return (
    <View style={styles.container}>
      {/* Header */}
      <Appbar.Header style={styles.header}>
        <Appbar.BackAction onPress={() => router.back()} color="white" />
        <Appbar.Content
          title="Select contact"
          subtitle={`${CONTACTS.length} contacts`}
          titleStyle={styles.headerTitle}
          subtitleStyle={styles.headerSubtitle}
        />
        <Appbar.Action icon="magnify" onPress={() => {}} color="white" />
        <Appbar.Action icon="dots-vertical" onPress={() => {}} color="white" />
      </Appbar.Header>

      <FlatList
        data={CONTACTS}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={() => (
          <View>
            <List.Item
              title="New group"
              left={(props) => (
                <List.Icon
                  {...props}
                  icon="account-group"
                  color="white"
                  style={styles.iconCircle}
                />
              )}
              onPress={() => console.log("New Group")}
            />
            <List.Item
              title="New contact"
              left={(props) => (
                <List.Icon
                  {...props}
                  icon="account-plus"
                  color="white"
                  style={styles.iconCircle}
                />
              )}
              onPress={() => console.log("New Contact")}
              right={(props) => <List.Icon {...props} icon="qrcode" />}
            />
            <Text style={styles.sectionHeader}>Contacts on WhatsApp</Text>
          </View>
        )}
        // Contact-e click korle tar data pathiye deya hobe
        renderItem={({ item }) => (
          <List.Item
            title={item.name}
            description={item.status}
            left={() => <Avatar.Image size={45} source={{ uri: item.image }} />}
            onPress={() => {
              router.push({
                pathname: "/(main)/chat",
                params: {
                  userName: item.name,
                  userId: item.id,
                  userImage: item.image,
                },
              } as any);
            }}
          />
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "white" },
  header: { backgroundColor: "#008069" }, // WhatsApp Dark Green
  headerTitle: { color: "white", fontSize: 18, fontWeight: "bold" },
  headerSubtitle: { color: "white", fontSize: 12 },
  iconCircle: {
    backgroundColor: "#00a884",
    borderRadius: 25,
    padding: 5,
  },
  sectionHeader: {
    padding: 15,
    fontSize: 14,
    fontWeight: "bold",
    color: "#667781",
    backgroundColor: "#f0f2f5",
  },
});

export default NewChatScreen;
