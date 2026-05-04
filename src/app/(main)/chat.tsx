import ChatHeader from "@/src/components/atoms/chatHeader";
import imagePath from "@/src/constants/imagePath";
import colors from "@/src/styles/colors";
import Chat from "@codsod/react-native-chat";
import React, { useState } from "react";
import { View } from "react-native";

const ChatScreen = () => {
  const [messages, setMessages] = useState<any>([
    {
      _id: 1,
      text: "Hello",
      createdAt: new Date(),
      user: {
        _id: 2,
        name: "Monir",
      },
    },
  ]);

  const onSendMessage = (text: string) => {
    const message = {
      _id: messages.length + 1,
      text,
      createdAt: new Date(),
      user: {
        _id: 1,
        name: "Monirul",
      },
    };
    setMessages((prevMessages: any) => [message, ...prevMessages]);
  };
  return (
    <View style={{ flex: 1, marginTop: 30 }}>
      <ChatHeader />
      <Chat
        messages={messages}
        themeColor={colors.primary}
        themeTextColor={colors.white}
        showSenderAvatar={false}
        showReceiverAvatar={false}
        placeholder="Enter Your Message"
        inputBorderColor={colors.primary}
        backgroundColor={colors.lightGray}
        inputBackgroundColor={colors.lightGray}
        placeholderColor={colors.darkGray}
        backgroundImage={imagePath.chat_bg_dark}
        setMessages={(val) => onSendMessage(val)}
        showEmoji={true}
        onPressEmoji={() => alert("Emoji Button Pressed..")}
        showAttachment={true}
        onPressAttachment={() => console.log("Attachment Button Pressed..")}
        user={{
          _id: 1,
          name: "Monirul",
        }}
        timeContainerColor="red"
        timeContainerTextColor="white"
        // onEndReached={() => alert("You have reached the end of the page")}
      />
    </View>
  );
};

export default ChatScreen;
