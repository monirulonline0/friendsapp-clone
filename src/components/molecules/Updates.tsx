import * as React from "react";
import { ScrollView, StyleSheet } from "react-native";
import { Avatar, List } from "react-native-paper";

const Updates = () => (
  <ScrollView style={styles.container}>
    <List.Section title="Status">
      <List.Item
        title="My Status"
        description="Tap to add status update"
        left={(props) => <Avatar.Icon {...props} size={50} icon="plus" />}
      />
    </List.Section>
    <List.Section title="Recent updates">
      <List.Item
        title="Jane Smith"
        description="20 minutes ago"
        left={(props) => (
          <Avatar.Image
            {...props}
            size={50}
            source={{ uri: "https://i.pravatar.cc/150?u=2" }}
            style={{ borderWidth: 2, borderColor: "#25D366" }}
          />
        )}
      />
    </List.Section>
  </ScrollView>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
});

export default Updates;
