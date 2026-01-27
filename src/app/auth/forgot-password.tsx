import Input from "@/components/Input";
import { Feather, MaterialCommunityIcons } from "@expo/vector-icons";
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

export default function ForgotPassword() {
  const dimension = Dimensions.get("window");
  const [email, setEmail] = useState("");
  const [telephone, setTelephone] = useState("");
  const [mode, setMode] = useState<"tel" | "email">("tel");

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
        <Text style={{ color: "#404040" }}>Reset Password</Text>
      </ImageBackground>
      <View
        style={{
          paddingHorizontal: 40,
          width: dimension.width,
          paddingTop: 20,
          gap: 40,
        }}
      >
        <View
          style={{
            backgroundColor: "#FAFAFA",
            height: 34,
            borderRadius: 13,
            flexDirection: "row",
            justifyContent: "space-between",
            padding: 2.5,
          }}
        >
          <Pressable
            style={{
              width: "50%",
              paddingTop: 8,
              backgroundColor: mode === "tel" ? "white" : "transparent",
              borderRadius: 11,
            }}
            onPress={() => {
              setMode("tel");
            }}
          >
            <Text
              style={{
                fontWeight: 600,
                fontSize: 11,
                textAlign: "center",
                color: mode === "tel" ? "#1A1528" : "#404040",
              }}
            >
              Telephone
            </Text>
          </Pressable>
          <Pressable
            style={{
              width: "50%",
              paddingTop: 8,
              backgroundColor: mode === "email" ? "white" : "transparent",
              borderRadius: 11,
            }}
            onPress={() => {
              setMode("email");
            }}
          >
            <Text
              style={{
                fontWeight: 600,
                fontSize: 11,
                textAlign: "center",
                color: mode === "email" ? "#1A1528" : "#404040",
              }}
            >
              Email
            </Text>
          </Pressable>
        </View>
        {mode === "email" ? (
          <Input
            setValue={setEmail}
            value={email}
            placeholder="Enter Email"
            label="Email"
          >
            <MaterialCommunityIcons name="email-outline" size={15} />
          </Input>
        ) : (
          <Input
            setValue={setTelephone}
            value={telephone}
            placeholder="Enter Telephone"
            label="Telephone"
          >
            <Feather name="smartphone" size={15} />
          </Input>
        )}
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
            router.navigate("/auth/forgot-password-otp");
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
          <Text style={{ color: "white" }}>Reset Password</Text>
        </Pressable>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
