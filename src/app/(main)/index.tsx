import HeaderComp from "@/src/components/atoms/Headercomp";
import Calls from "@/src/components/molecules/Calls";
import Chats from "@/src/components/molecules/Chats";
import Communities from "@/src/components/molecules/Communities";
import Updates from "@/src/components/molecules/Updates";
import { useRouter } from "expo-router"; // Navigation er jonno import
import React, { useState } from "react";
import { Alert, StyleSheet, View } from "react-native";
import { BottomNavigation, FAB } from "react-native-paper";
import { moderateScale } from "react-native-size-matters";

const Main = () => {
  const [index, setIndex] = useState(0);
  const router = useRouter(); // Router initialize kora holo

  const [routes] = useState([
    {
      key: "chats",
      title: "Chats",
      focusedIcon: "message",
      unfocusedIcon: "message-outline",
    },
    {
      key: "updates",
      title: "Updates",
      focusedIcon: "circle-slice-8",
      unfocusedIcon: "circle-outline",
    },
    {
      key: "communities",
      title: "Communities",
      focusedIcon: "account-group",
      unfocusedIcon: "account-group-outline",
    },
    {
      key: "calls",
      title: "Calls",
      focusedIcon: "phone",
      unfocusedIcon: "phone-outline",
    },
  ]);

  const renderScene = BottomNavigation.SceneMap({
    chats: Chats,
    updates: Updates,
    communities: Communities,
    calls: Calls,
  });

  const renderHeader = () => {
    const currentRoute = routes[index];
    return (
      <HeaderComp
        title={currentRoute.key === "chats" ? "WhatsApp" : currentRoute.title}
        isChat={currentRoute.key === "chats"}
      />
    );
  };

  return (
    <View style={styles.container}>
      {renderHeader()}

      <View style={{ flex: 1 }}>
        <BottomNavigation
          navigationState={{ index, routes }}
          onIndexChange={setIndex}
          renderScene={renderScene}
          barStyle={{ backgroundColor: "white", height: moderateScale(70) }}
          activeColor="#008069"
        />

        {/* --- Floating Action Buttons (Shudhu Chat Tab-e dekhabe) --- */}
        {index === 0 && (
          <View style={styles.fabContainer}>
            {/* Meta AI Style Icon */}
            <FAB
              icon="creation" // AI or spark icon
              style={styles.aiFab}
              color="#008069"
              onPress={() =>
                Alert.alert("Meta AI", "AI Assistant coming soon!")
              }
              size="small"
            />

            {/* Main Plus (+) Icon - Work to navigate chat */}
            <FAB
              icon="message-plus" // WhatsApp-er moto message icon
              style={styles.plusFab}
              color="white"
              onPress={() => {
                console.log("Opening Contact List...");
                router.push("/(main)/new-chat" as any); // Eti apnar contact list screen-e niye jabe
              }}
            />
          </View>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
    // Top margin phone notch er jonno
    paddingTop: moderateScale(1),
    paddingBottom: moderateScale(30),
  },
  fabContainer: {
    position: "absolute",
    right: moderateScale(16),
    // Bottom bar er thik upore rakhar jonno position
    bottom: moderateScale(85),
    alignItems: "center",
  },
  aiFab: {
    backgroundColor: "#FFFFFF",
    marginBottom: moderateScale(15),
    elevation: 4,
    borderRadius: moderateScale(12),
    width: moderateScale(42),
    height: moderateScale(42),
    justifyContent: "center",
    alignItems: "center",
  },
  plusFab: {
    backgroundColor: "#008069",
    borderRadius: moderateScale(16),
    elevation: 5,
    width: moderateScale(56),
    height: moderateScale(56),
    justifyContent: "center",
    alignItems: "center",
  },
});

export default Main;
