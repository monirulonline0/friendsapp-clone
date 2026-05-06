import * as React from "react";
import { StyleSheet, View } from "react-native";
import { Avatar, Button, Text } from "react-native-paper";

const Communities = () => (
  <View style={styles.center}>
    <Avatar.Icon
      size={80}
      icon="account-group"
      style={{ backgroundColor: "#eee" }}
      color="#555"
    />
    <Text variant="headlineSmall" style={{ marginTop: 20, fontWeight: "bold" }}>
      Stay connected with communities
    </Text>
    <Text
      style={{
        textAlign: "center",
        paddingHorizontal: 40,
        marginTop: 10,
        color: "grey",
      }}
    >
      Communities bring members together in topic-based groups.
    </Text>
    <Button
      mode="contained"
      style={{ marginTop: 20, backgroundColor: "#008069" }}
    >
      Start your community
    </Button>
  </View>
);

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },
});

export default Communities;
