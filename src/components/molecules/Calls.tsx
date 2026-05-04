import imagePath from "@/src/constants/imagePath";
import Feather from "@expo/vector-icons/Feather";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import Ionicons from "@expo/vector-icons/Ionicons";
import React from "react";
import { FlatList, StyleSheet, View } from "react-native";
import { moderateScale } from "react-native-size-matters";
import MessageCard from "./MessageCard";

const Calls = () => {
  const data = [
    {
      image: imagePath.logo,
      name: "Monirul",
      message: "today, 2:00 pm",
      rightIcon: <FontAwesome name="video-camera" style={styles.callIcon} />,
      messageLeftIcon: (
        <Feather name="arrow-up-right" style={styles.messageRightIcon} />
      ),
    },
    {
      image: imagePath.logo,
      name: "Monir",
      message: "26 June, 11:04 pm",
      rightIcon: <Ionicons name="call" style={styles.callIcon} />,
      messageLeftIcon: (
        <Feather
          name="arrow-down-left"
          style={(styles.messageRightIcon, { color: "red" })}
        />
      ),
    },
    {
      image: imagePath.logo,
      name: "Monirul Haque",
      message: "26 June, 11:03 pm",
      rightIcon: <FontAwesome name="video-camera" style={styles.callIcon} />,
      messageLeftIcon: (
        <Feather
          name="arrow-down-left"
          style={(styles.messageRightIcon, { color: "red" })}
        />
      ),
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
              rightIcon={item?.rightIcon}
              messageLeftIcon={item?.messageLeftIcon}
            />
          );
        }}
      />
    </View>
  );
};
const styles = StyleSheet.create({
  callIcon: {
    color: "#008069",
    fontSize: moderateScale(20),
  },
  messageRightIcon: {
    fontSize: moderateScale(15),
    color: "#008069",
  },
});
export default Calls;
