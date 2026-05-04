import ButtonComp from "@/src/components/atoms/ButtonComp";
import AntDesign from "@expo/vector-icons/AntDesign";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import CountryPicker from "react-native-country-picker-modal";
import { SafeAreaView } from "react-native-safe-area-context";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";

const Login = () => {
  const [visible, setVisible] = useState(false);
  const [CountryName, setCountryName] = useState("Bangladesh");
  const [CountryCode, setCountryCode] = useState("+ 880");

  const onNextButtonClick = () => {
    router.push("/(auth)/verify_otp");
  };
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.heading_container}>
          <Text style={styles.heading}>Enter your phone number</Text>
          <Text style={styles.description}>
            WhatsApp will need to verify your phone number.
            <Text style={styles.link_description}> What’s my number?</Text>
          </Text>
        </View>
        <View style={styles.input_main_container}>
          <TouchableOpacity
            style={styles.dropdown_container}
            onPress={() => setVisible(true)}
          >
            <View />
            <Text style={styles.dropdown_title}>{CountryName}</Text>
            <AntDesign name="caret-down" style={styles.dropdown_icon} />
          </TouchableOpacity>
          <View style={styles.horizontal_line_bd} />
          <View style={styles.input_container}>
            <View style={styles.country_code}>
              <Text style={styles.country_code_text}>{CountryCode}</Text>
              <View style={styles.horizontal_line} />
            </View>
            <View style={styles.input}>
              <TextInput
                style={styles.text_input}
                placeholder="Enter Your Phone Number"
              />
              <View style={styles.horizontal_line} />
            </View>
          </View>
        </View>
      </View>
      <View style={styles.footer}>
        <ButtonComp
          title="Next"
          style={styles.btn_text}
          onPress={onNextButtonClick}
        />
      </View>
      {visible && (
        <CountryPicker
          visible={true}
          countryCode="BD"
          onClose={() => setVisible(false)}
          withFilter
          onSelect={(e: any) => {
            setCountryCode(`+${e.callingCode[0]} `);
            setCountryName(e.name);
          }}
        />
      )}
    </SafeAreaView>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "space-around",
    paddingVertical: verticalScale(50),
    alignItems: "center",
    paddingHorizontal: scale(40),
  },
  header: {
    gap: verticalScale(50),
  },
  footer: {},
  heading_container: {
    gap: verticalScale(20),
  },
  input_main_container: {},
  input_container: {
    paddingVertical: verticalScale(12),
    flexDirection: "row",
    alignItems: "center",
    gap: scale(20),
  },
  heading: {
    fontSize: moderateScale(20),
    color: "black",
    fontWeight: "bold",
    textAlign: "center",
  },
  description: {
    textAlign: "center",
    fontSize: moderateScale(13),
    fontWeight: "400",
    color: "black",
  },
  link_description: {
    color: "#002Ac0",
  },
  btn_text: {
    paddingHorizontal: scale(29),
  },
  horizontal_line: {
    width: "100%",
    height: verticalScale(2),
    backgroundColor: "#05AA82",
  },
  horizontal_line_bd: {
    width: "100%",
    height: verticalScale(1),
    backgroundColor: "#00A884",
  },
  dropdown_container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: verticalScale(10),
    paddingHorizontal: scale(20),
  },
  dropdown_title: {
    fontSize: moderateScale(16),
    fontWeight: "500",
    color: "black",
  },
  dropdown_icon: {
    fontSize: moderateScale(14),
    color: "black",
  },
  country_code: {
    gap: verticalScale(10),
  },
  country_code_text: {
    fontSize: moderateScale(14),
    fontWeight: "500",
    color: "black",
    paddingVertical: verticalScale(3),
  },
  input: {
    // gap: verticalScale(10),
    flex: 1,
  },
  text_input: {
    // gap: verticalScale(10),
    flex: 1,
    fontSize: moderateScale(16),
    fontWeight: "500",
    color: "black",
  },
});
export default Login;
