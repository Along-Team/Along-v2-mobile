import Input from "@/components/Input";
import { MaterialIcons } from "@expo/vector-icons";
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
import { SafeAreaView } from "react-native-safe-area-context";

export default function ResetPassword() {
  const dimension = Dimensions.get("window");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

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
        resizeMode="contain"
        style={{
          height: 300,
          width: dimension.width,
          justifyContent: "center",
          alignItems: "center",
          paddingBottom: 50,
          gap: 20,
        }}
      >
        <Image
          source={require("@/assets/images/triip.png")}
          width={100}
          height={49}
          style={{ marginTop: 40, height: 49, width: 100 }}
        />
        <Text style={{ color: "#404040" }}>
          Create a new password for your account
        </Text>
      </ImageBackground>
      <View
        style={{
          paddingHorizontal: 40,
          width: dimension.width,
          paddingTop: 20,
          gap: 30,
        }}
      >
        <View
          style={{
            gap: 20,
          }}
        >
          <Input
            setValue={setPassword}
            value={password}
            placeholder="Enter New Password"
            label="New Password"
            password={true}
          >
            <MaterialIcons name="lock-outline" size={15} />
          </Input>
          <Text
            style={{
              lineHeight: 16,
              color: "#9D9D9D",
              fontSize: 12,
            }}
          >
            Minimum 8 characters, with a combination of upper and lower case
            letters, characters and numbers.
          </Text>
        </View>
        <Input
          setValue={setConfirmPassword}
          value={confirmPassword}
          placeholder="Re-enter New Password"
          label="Verify New Password"
          password={true}
        >
          <MaterialIcons name="lock-outline" size={15} />
        </Input>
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
            router.navigate("/auth/login");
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
          <Text style={{ color: "white" }}>Change Password</Text>
        </Pressable>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
