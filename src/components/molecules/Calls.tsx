import * as React from "react";
import { ScrollView, StyleSheet } from "react-native";
import { Avatar, List } from "react-native-paper";

const Calls = () => (
  <ScrollView style={styles.container}>
    <List.Item
      title="Mom"
      description="May 4, 10:15 AM"
      left={(props) => (
        <Avatar.Image
          {...props}
          size={50}
          source={{ uri: "https://i.pravatar.cc/150?u=3" }}
        />
      )}
      right={(props) => (
        <List.Icon {...props} icon="phone-outgoing" color="#25D366" />
      )}
    />
    <List.Item
      title="Brother"
      description="Incoming • Yesterday"
      left={(props) => (
        <Avatar.Image
          {...props}
          size={50}
          source={{ uri: "https://i.pravatar.cc/150?u=4" }}
        />
      )}
      right={(props) => <List.Icon {...props} icon="video" color="#25D366" />}
    />
  </ScrollView>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
});

export default Calls;
