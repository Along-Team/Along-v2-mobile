import { router } from "expo-router";
import React, { useState } from "react";
import {
  Dimensions,
  Image,
  ImageBackground,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  Text,
  View,
} from "react-native";
import { OtpInput } from "react-native-otp-entry";
import { SafeAreaView } from "react-native-safe-area-context";

export default function CreateAccountOtp() {
  const dimension = Dimensions.get("window");
  const [otp, setOtp] = useState("");

  return (
    <SafeAreaView
      style={{
        backgroundColor: "white",
        flex: 1,
        alignItems: "center",
        position: "relative",
        height: dimension.height,
      }}
    >
      <ImageBackground
        source={require("@/assets/images/auth-bg.png")}
        resizeMode="cover"
        style={{
          height: 200,
          width: dimension.width,
          justifyContent: "center",
          alignItems: "center",
          paddingBottom: 20,
          gap: 20,
        }}
      >
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            gap: 10,
            marginTop: 40,
          }}
        >
          <View
            style={{
              backgroundColor: "#F5F5F5",
              width: 29,
              height: 12,
              borderRadius: 9500,
            }}
          ></View>
          <View
            style={{
              backgroundColor: "#FF8811",
              width: 29,
              height: 19,
              borderRadius: 9500,
              borderWidth: 5,
              borderColor: "#FFD89F",
            }}
          ></View>
          <View
            style={{
              backgroundColor: "#F5F5F5",
              width: 29,
              height: 12,
              borderRadius: 9500,
            }}
          ></View>
          <View
            style={{
              backgroundColor: "#F5F5F5",
              width: 29,
              height: 12,
              borderRadius: 9500,
            }}
          ></View>
          <View
            style={{
              backgroundColor: "#F5F5F5",
              width: 29,
              height: 12,
              borderRadius: 9500,
            }}
          ></View>
        </View>
        <Image
          source={require("@/assets/images/triip.png")}
          width={100}
          height={49}
          style={{ height: 49, width: 100 }}
        />
        <Text style={{ color: "#404040" }}>
          We have sent a 5-digit Security Code
        </Text>
      </ImageBackground>
      <View
        style={{
          paddingHorizontal: 40,
          width: dimension.width,
          gap: 25,
        }}
      >
        <OtpInput
          numberOfDigits={5}
          onTextChange={setOtp}
          focusColor="black"
          placeholder="00000"
          autoFocus={false}
          theme={{
            pinCodeContainerStyle: {
              backgroundColor: "#FAFAFA",
              borderRadius: 11,
              borderWidth: 0,
              width: 48,
              height: 48,
            },
            containerStyle: {
              display: "flex",
              flexDirection: "row",
              gap: 7,
              alignItems: "center",
              justifyContent: "center",
            },
            placeholderTextStyle: { color: "#9D9D9D" },
          }}
        />
        <View
          style={{
            gap: 12,
            alignItems: "center",
          }}
        >
          <Text
            style={{
              fontSize: 12,
              color: "#9D9D9D",
            }}
          >
            Haven&apos;t received your code?
          </Text>
          <Pressable>
            <Text
              style={{
                fontSize: 12,
                color: "#1F1F1F",
                fontWeight: 600,
              }}
            >
              Send the code again
            </Text>
          </Pressable>
        </View>
      </View>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{
          width: dimension.width,
          alignItems: "center",
          justifyContent: "flex-end",
          position: "absolute",
          bottom: 80,
        }}
      >
        <Pressable
          onPress={() => {
            router.navigate("/auth/(driver)/create-account-profile-picture");
          }}
          style={{
            maxWidth: 300,
            width: "100%",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: 1000,
            backgroundColor: "#1A1528",
            paddingHorizontal: 20,
            paddingVertical: 14,
          }}
        >
          <Text style={{ color: "white" }}>Next</Text>
        </Pressable>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
