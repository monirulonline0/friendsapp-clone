import ChatHeader from "@/src/components/atoms/chatHeader";
import imagePath from "@/src/constants/imagePath";
import colors from "@/src/styles/colors";
import Chat from "@codsod/react-native-chat";
import { useLocalSearchParams } from "expo-router";
import React, { useState } from "react";
import { Platform, StatusBar, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const ChatScreen = () => {
  const { userName, userImage } = useLocalSearchParams();
  const [messages, setMessages] = useState<any>([]);

  const onSendMessage = (text: string) => {
    if (text.trim().length === 0) return;
    const message = {
      _id: Math.random().toString(),
      text,
      createdAt: new Date(),
      user: { _id: 1, name: "Monirul" },
    };
    setMessages((prevMessages: any) => [message, ...prevMessages]);
  };

  return (
    // SafeAreaView nishchit korbe jate Header notch-er niche thake
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.mainContainer}>
        {/* Header Section */}
        <ChatHeader
          userName={userName as string}
          userImage={userImage as string}
        />

        {/* Chat Section */}
        <View style={styles.chatWrapper}>
          <Chat
            messages={messages}
            themeColor={colors.primary || "#008069"}
            themeTextColor={colors.white}
            showSenderAvatar={false}
            showReceiverAvatar={false}
            placeholder={`Message ${userName}...`}
            backgroundImage={imagePath.chat_bg_dark}
            setMessages={(val) => onSendMessage(val)}
            user={{ _id: 1, name: "Monirul" }}
            // niche onno kono style thakle thakuk, kintu inputStyle remove korun
          />
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    // paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0, // <--- EI LINE-TI MUCHE FELUN
  },
  mainContainer: {
    flex: 1,
    // Jodi ekhon-o ektu niche mone hoy, tobe ekhane negative margin deya jay
    marginTop: -5,
  },
  chatWrapper: {
    flex: 1,
    paddingBottom: Platform.OS === "ios" ? 0 : 5,
  },
});

export default ChatScreen;
