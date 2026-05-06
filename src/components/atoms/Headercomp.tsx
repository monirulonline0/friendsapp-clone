import { CameraView, useCameraPermissions } from "expo-camera"; // Camera import
import { useRouter } from "expo-router";
import React, { useRef, useState } from "react";
import {
  Alert,
  Image,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Appbar, Chip, IconButton, Menu, Searchbar } from "react-native-paper";

const FILTERS_DATA = ["All", "Unread", "Favorites", "Groups"];

const HeaderComp = ({
  title,
  isChat = false,
}: {
  title: string;
  isChat?: boolean;
}) => {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");
  const [menuVisible, setMenuVisible] = useState(false);

  // --- Camera States ---
  const [showCamera, setShowCamera] = useState(false);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [permission, requestPermission] = useCameraPermissions();
  const cameraRef = useRef<any>(null);

  // --- Functions ---
  const openMenu = () => setMenuVisible(true);
  const closeMenu = () => setMenuVisible(false);

  const handleMenuClick = (route: any) => {
    closeMenu();
    router.push(route);
  };

  // Real Camera Open Function
  const handleCameraAction = async () => {
    if (!permission?.granted) {
      const { granted } = await requestPermission();
      if (!granted) {
        Alert.alert(
          "Permission Required",
          "Please allow camera access to use this feature.",
        );
        return;
      }
    }
    setShowCamera(true);
  };

  const takePicture = async () => {
    if (cameraRef.current) {
      try {
        const photo = await cameraRef.current.takePictureAsync();
        setCapturedImage(photo.uri);
      } catch (error) {
        Alert.alert("Error", "Could not take photo");
      }
    }
  };

  return (
    <View style={styles.mainContainer}>
      <Appbar.Header style={styles.headerTop}>
        <Appbar.Content title={title} titleStyle={styles.title} />

        {/* Camera Icon - Now calls handleCameraAction */}
        <Appbar.Action
          icon="camera-outline"
          color="#008069"
          onPress={handleCameraAction}
        />

        {/* 3-Dot Dropdown Menu */}
        <Menu
          visible={menuVisible}
          onDismiss={closeMenu}
          anchor={
            <Appbar.Action
              icon="dots-vertical"
              color="#008069"
              onPress={openMenu}
            />
          }
          contentStyle={styles.menuContent}
        >
          <Menu.Item
            onPress={() => handleMenuClick("/new-group")}
            title="New group"
          />
          <Menu.Item
            onPress={() => handleMenuClick("/new-broadcast")}
            title="New broadcast"
          />
          <Menu.Item
            onPress={() => handleMenuClick("/linked-devices")}
            title="Linked devices"
          />
          <Menu.Item
            onPress={() => handleMenuClick("/starred-messages")}
            title="Starred messages"
          />
          <Menu.Item
            onPress={() => handleMenuClick("/settings" as any)}
            title="Settings"
          />
        </Menu>
      </Appbar.Header>

      {/* --- Camera Modal --- */}
      <Modal visible={showCamera} animationType="slide">
        <View style={styles.cameraContainer}>
          {capturedImage ? (
            /* Image Preview */
            <View style={styles.previewContainer}>
              <Image
                source={{ uri: capturedImage }}
                style={styles.previewImage}
              />
              <View style={styles.previewOverlay}>
                <IconButton
                  icon="close"
                  iconColor="white"
                  size={30}
                  onPress={() => setCapturedImage(null)}
                />
                <TouchableOpacity
                  style={styles.sendBtn}
                  onPress={() => setShowCamera(false)}
                >
                  <Text style={styles.sendText}>Done</Text>
                </TouchableOpacity>
              </View>
            </View>
          ) : (
            /* Active Camera */
            <CameraView style={styles.camera} ref={cameraRef}>
              <View style={styles.cameraOverlay}>
                <IconButton
                  icon="close"
                  iconColor="white"
                  size={30}
                  onPress={() => setShowCamera(false)}
                  style={styles.closeBtn}
                />
                <View style={styles.bottomControls}>
                  <TouchableOpacity
                    style={styles.captureBtn}
                    onPress={takePicture}
                  >
                    <View style={styles.captureInner} />
                  </TouchableOpacity>
                  <Text style={styles.cameraText}>Tap to Capture</Text>
                </View>
              </View>
            </CameraView>
          )}
        </View>
      </Modal>

      {/* --- Search & Filters --- */}
      {isChat && (
        <View>
          <View style={styles.searchSection}>
            <Searchbar
              placeholder="Search..."
              value={searchQuery}
              onChangeText={setSearchQuery}
              style={styles.searchBar}
              mode="bar"
            />
          </View>
          <View style={styles.filterSection}>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.scrollContent}
            >
              {FILTERS_DATA.map((f) => (
                <TouchableOpacity key={f} onPress={() => setActiveFilter(f)}>
                  <Chip selected={activeFilter === f} style={styles.chip}>
                    {f}
                  </Chip>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: { backgroundColor: "#FFFFFF", paddingBottom: 10 },
  headerTop: { backgroundColor: "#FFFFFF", elevation: 0, height: 48 },
  title: { color: "#008069", fontSize: 22, fontWeight: "bold" },
  menuContent: {
    backgroundColor: "white",
    marginTop: 40,
    borderRadius: 4,
    elevation: 5,
  },
  searchSection: { paddingHorizontal: 15, marginVertical: 6 },
  searchBar: {
    backgroundColor: "#f6f6f6",
    height: 44,
    borderRadius: 25,
    elevation: 0,
  },

  filterSection: { paddingLeft: 15, marginTop: 4 },
  scrollContent: { gap: 8, paddingRight: 20 },
  chip: { borderRadius: 20, height: 32 },

  // Camera Styles
  cameraContainer: { flex: 1, backgroundColor: "black" },
  camera: { flex: 1 },
  cameraOverlay: { flex: 1, justifyContent: "space-between", padding: 20 },
  closeBtn: { marginTop: 30, alignSelf: "flex-start" },
  bottomControls: { alignItems: "center", marginBottom: 40 },
  captureBtn: {
    width: 70,
    height: 70,
    borderRadius: 35,
    borderWidth: 4,
    borderColor: "white",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },
  captureInner: {
    width: 55,
    height: 55,
    borderRadius: 27.5,
    backgroundColor: "white",
  },
  cameraText: { color: "white", fontWeight: "bold" },
  previewContainer: { flex: 1, backgroundColor: "black" },
  previewImage: { flex: 1, resizeMode: "contain" },
  previewOverlay: {
    position: "absolute",
    top: 40,
    left: 10,
    right: 10,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  sendBtn: {
    backgroundColor: "#008069",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
  },
  sendText: { color: "white", fontWeight: "bold" },
});

export default HeaderComp;
