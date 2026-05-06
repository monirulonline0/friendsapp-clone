import imagePath from "@/src/constants/imagePath";
import { router } from "expo-router"; // Navigation-er jonno
import React from "react";
import { FlatList, View } from "react-native";
import MessageCard from "./MessageCard";

const CHAT_DATA = [
  {
    id: "1",
    name: "Monir",
    message: "Hello vai",
    time: "12:00 PM",
    count: 1,
    image: imagePath.user_placeholder,
  },
  // ... aro data
];

const Chats = () => {
  return (
    <View style={{ flex: 1, backgroundColor: "white" }}>
      <FlatList
        data={CHAT_DATA}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <MessageCard
            name={item.name}
            message={item.message}
            time={item.time}
            count={item.count}
            image={item.image}
            onPress={() => router.push("/(main)/chat")} // Ekhane click korle detail chat-e jabe
          />
        )}
      />
    </View>
  );
};

export default Chats;
