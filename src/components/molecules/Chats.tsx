import imagePath from "@/src/constants/imagePath";
import { router } from "expo-router";
import React from "react";
import { FlatList, View } from "react-native";
import MessageCard from "./MessageCard";

const Chats = () => {
  const onPressFunction = () => {
    router.navigate({
      pathname: "/chat",
    });
  };

  const data = [
    {
      image: imagePath.logo,
      name: "Monirul",
      message: "Hi How are you",
      time: "9:20 am",
      messageCount: 2,
      onPress: onPressFunction,
    },
    {
      image: imagePath.logo,
      name: "Monir",
      message: "Hi How are you",
      time: "9:30 am",
      messageCount: 1,
      onPress: onPressFunction,
    },
    {
      image: imagePath.logo,
      name: "Monirul Haque",
      message: "Hi How are you",
      time: "9:40 am",
      messageCount: 0,
      onPress: onPressFunction,
    },
  ];
  return (
    <View style={{ flex: 1 }}>
      <FlatList
        data={data}
        renderItem={({ item }) => {
          return (
            <MessageCard
              name={item?.name}
              message={item?.message}
              image={item?.image}
              time={item?.time}
              count={item?.messageCount}
              onPress={item?.onPress}
            />
          );
        }}
      />
    </View>
  );
};

export default Chats;
