import {
    Ionicons,
    MaterialCommunityIcons,
    MaterialIcons,
} from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import {
    Dimensions,
    Image,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

const { width } = Dimensions.get("window");

const UserDetails = () => {
  const { userName, userImage } = useLocalSearchParams();
  const router = useRouter();

  return (
    <View style={styles.container}>
      <StatusBar
        barStyle="light-content"
        translucent
        backgroundColor="transparent"
      />

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* --- 1. Profile Image Section --- */}
        <View style={styles.imageHeader}>
          <Image
            source={{
              uri: (userImage as string) || "https://via.placeholder.com/400",
            }}
            style={styles.profileImg}
          />
          {/* Back Button Overlay */}
          <TouchableOpacity
            style={styles.backBtn}
            onPress={() => router.back()}
          >
            <Ionicons name="arrow-back" size={26} color="white" />
          </TouchableOpacity>
          {/* Name Overlay */}
          <Text style={styles.imageName}>{userName}</Text>
        </View>

        {/* --- 2. Quick Action Buttons --- */}
        <View style={styles.actionRow}>
          <View style={styles.actionItem}>
            <Ionicons name="call-outline" size={24} color="#008069" />
            <Text style={styles.actionText}>Audio</Text>
          </View>
          <View style={styles.actionItem}>
            <Ionicons name="videocam-outline" size={24} color="#008069" />
            <Text style={styles.actionText}>Video</Text>
          </View>
          <View style={styles.actionItem}>
            <Ionicons name="search-outline" size={24} color="#008069" />
            <Text style={styles.actionText}>Search</Text>
          </View>
        </View>

        {/* --- 3. About Section --- */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>About and phone number</Text>
          <Text style={styles.aboutStatus}>
            Hey there! I am using WhatsApp.
          </Text>
          <Text style={styles.aboutDate}>April 25, 2026</Text>
          <View style={styles.divider} />
          <View style={styles.phoneRow}>
            <View>
              <Text style={styles.phoneNumber}>+880 17XX-XXXXXX</Text>
              <Text style={styles.phoneLabel}>Mobile</Text>
            </View>
            <View style={styles.phoneIcons}>
              <MaterialCommunityIcons
                name="message-text"
                size={22}
                color="#008069"
              />
              <Ionicons
                name="call"
                size={22}
                color="#008069"
                style={{ marginLeft: 20 }}
              />
            </View>
          </View>
        </View>

        {/* --- 4. Notification Settings --- */}
        <View style={styles.section}>
          <TouchableOpacity style={styles.listItem}>
            <Ionicons name="notifications-outline" size={24} color="#666" />
            <Text style={styles.listText}>Mute notifications</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.listItem}>
            <MaterialCommunityIcons
              name="music-note-outline"
              size={24}
              color="#666"
            />
            <Text style={styles.listText}>Custom notifications</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.listItem}>
            <Ionicons name="image-outline" size={24} color="#666" />
            <Text style={styles.listText}>Media visibility</Text>
          </TouchableOpacity>
        </View>

        {/* --- 5. Encryption Section --- */}
        <View style={styles.section}>
          <TouchableOpacity style={styles.listItem}>
            <Ionicons name="lock-closed-outline" size={24} color="#666" />
            <View style={{ flex: 1 }}>
              <Text style={styles.listText}>Encryption</Text>
              <Text style={styles.subText}>
                Messages and calls are end-to-end encrypted. Tap to verify.
              </Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* --- 6. Danger Zone --- */}
        <View style={styles.section}>
          <TouchableOpacity style={styles.listItem}>
            <MaterialIcons name="block" size={24} color="#D32F2F" />
            <Text style={[styles.listText, { color: "#D32F2F" }]}>
              Block {userName}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.listItem}>
            {/* Option 1: MaterialIcons use korle name hobe 'thumb-down' */}
            <MaterialIcons name="thumb-down" size={24} color="#D32F2F" />

            {/* Athoba Option 2: MaterialCommunityIcons use korle 'thumb-down-outline' kaj korbe */}
            {/* <MaterialCommunityIcons name="thumb-down-outline" size={24} color="#D32F2F" /> */}

            <Text style={[styles.listText, { color: "#D32F2F" }]}>
              Report {userName}
            </Text>
          </TouchableOpacity>
        </View>

        <View style={{ height: 50 }} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F0F2F5" },
  imageHeader: { width: width, height: width, backgroundColor: "#ccc" },
  profileImg: { width: "100%", height: "100%", resizeMode: "cover" },
  backBtn: {
    position: "absolute",
    top: 50,
    left: 20,
    backgroundColor: "rgba(0,0,0,0.2)",
    borderRadius: 20,
    padding: 4,
  },
  imageName: {
    position: "absolute",
    bottom: 15,
    left: 20,
    color: "white",
    fontSize: 26,
    fontWeight: "500",
    textShadowColor: "rgba(0, 0, 0, 0.75)",
    textShadowOffset: { width: -1, height: 1 },
    textShadowRadius: 10,
  },
  actionRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    backgroundColor: "white",
    paddingVertical: 15,
    borderBottomWidth: 0.5,
    borderBottomColor: "#E0E0E0",
  },
  actionItem: { alignItems: "center" },
  actionText: { color: "#008069", marginTop: 5, fontSize: 13 },
  section: {
    backgroundColor: "white",
    marginTop: 10,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  sectionLabel: {
    color: "#008069",
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 10,
  },
  aboutStatus: { fontSize: 16, color: "#000" },
  aboutDate: { fontSize: 13, color: "#666", marginTop: 4 },
  divider: { height: 0.5, backgroundColor: "#E0E0E0", marginVertical: 12 },
  phoneRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  phoneNumber: { fontSize: 16, color: "#000" },
  phoneLabel: { fontSize: 13, color: "#666" },
  phoneIcons: { flexDirection: "row" },
  listItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 15,
    gap: 20,
  },
  listText: { fontSize: 16, color: "#000" },
  subText: { fontSize: 13, color: "#666", marginTop: 2 },
});

export default UserDetails;
