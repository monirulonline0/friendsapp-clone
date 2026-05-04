import imagePath from "@/src/constants/imagePath";
import Ionicons from "@expo/vector-icons/Ionicons";
import React from "react";
import { FlatList, StyleSheet, View } from "react-native";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";
import MessageCard from "./MessageCard";

const Status = () => {
  const data = [
    {
      image: imagePath.logo,
      name: "Monirul",
      message: "10 minutes ago",
    },
    {
      image: imagePath.logo,
      name: "Monir",
      message: "Today, 7:29 am",
    },
    {
      image: imagePath.logo,
      name: "Monirul Haque",
      message: "Yesterday, 7:29 am",
    },
  ];
  return (
    <View style={{ flex: 1, gap: 10 }}>
      <MessageCard
        name={"Monirul"}
        message={"Tap to add status update"}
        image={imagePath.logo}
        logocomponent={
          <View style={styles.logocomponentContainer}>
            <Ionicons
              name="add-outline"
              size={moderateScale(20)}
              color="black"
            />
          </View>
        }
      />

      <FlatList
        data={data}
        renderItem={({ item }) => {
          return (
            <MessageCard
              name={item?.name}
              message={item?.message}
              image={item?.image}
            />
          );
        }}
      />
    </View>
  );
};
const styles = StyleSheet.create({
  logocomponentContainer: {
    width: moderateScale(25),
    height: moderateScale(25),
    borderRadius: moderateScale(50),
    backgroundColor: "#008069",
    position: "absolute",
    bottom: verticalScale(-4),
    right: scale(-4),
    borderWidth: 2,
    borderColor: "black",
  },
});
export default Status;
