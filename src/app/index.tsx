import { router, useFocusEffect } from "expo-router";
import * as SystemUI from "expo-system-ui";
import React, { useState } from "react";
import {
  Dimensions,
  Image,
  ImageBackground,
  Pressable,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  const dimension = Dimensions.get("window");
  const [modal, setModal] = useState<"login" | "create" | "">("");

  useFocusEffect(() => {
    SystemUI.setBackgroundColorAsync("#FFCE48");
  });

  return (
    <SafeAreaView
      onTouchStart={() => {
        setModal("");
      }}
      style={{
        height: dimension.height,
        width: dimension.width,
        backgroundColor: "#FFCE48",
      }}
    >
      <ImageBackground
        source={require("@/assets/images/denmarkmap.png")}
        resizeMode="contain"
        style={{
          height: dimension.height,
          width: dimension.width,
          backgroundColor: "#FFCE48",
        }}
      >
        <View
          style={{
            width: "100%",
            height: "100%",
            alignItems: "center",
            justifyContent: "space-between",
            paddingBottom: 75,
            paddingTop: 180,
          }}
        >
          <Image
            source={require("@/assets/images/triip.png")}
            width={156}
            height={77}
          />
          {modal !== "" ? (
            <View
              onTouchStart={(e) => {
                e.stopPropagation();
              }}
              style={{
                padding: 14,
                backgroundColor: "#eee",
                borderRadius: 20,
                gap: 14,
                width: 300,
              }}
            >
              <View
                style={{
                  padding: 8,
                  paddingBottom: 24,
                }}
              >
                <Text style={{ fontSize: 17, fontWeight: 600 }}>
                  {modal === "login" ? "Login As" : "Create Account"}
                </Text>
                <Text style={{ fontSize: 17, lineHeight: 22 }}>
                  Are you a Triip driver or passenger?
                </Text>
              </View>
              <View
                style={{
                  width: "100%",
                  alignItems: "center",
                  gap: 12,
                }}
              >
                <Pressable
                  onPress={() => {
                    if (modal === "login") {
                      router.navigate("/auth/login");
                    } else if (modal === "create") {
                      router.navigate("/auth/(passenger)/create-account");
                    }
                    setModal("");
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
                  <Text style={{ color: "white" }}>Passenger</Text>
                </Pressable>
                <Pressable
                  onPress={() => {
                    if (modal === "login") {
                      router.navigate("/auth/login");
                    } else if (modal === "create") {
                      router.navigate("/auth/(driver)/create-account");
                    }
                    setModal("");
                  }}
                  style={{
                    maxWidth: 300,
                    width: "100%",
                    alignItems: "center",
                    justifyContent: "center",
                    borderRadius: 1000,
                    backgroundColor: "#78788029",
                    paddingHorizontal: 20,
                    paddingVertical: 14,
                  }}
                >
                  <Text style={{ color: "black" }}>Driver</Text>
                </Pressable>
              </View>
            </View>
          ) : undefined}
          <View
            style={{
              width: "100%",
              alignItems: "center",
              gap: 12,
            }}
          >
            <Pressable
              onPress={() => {
                setModal("login");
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
              <Text style={{ color: "white" }}>Log In</Text>
            </Pressable>
            <Pressable
              onPress={() => {
                setModal("create");
              }}
              style={{
                maxWidth: 300,
                width: "100%",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: 1000,
                backgroundColor: "#FF8811",
                paddingHorizontal: 20,
                paddingVertical: 14,
              }}
            >
              <Text style={{ color: "white" }}>Create Account</Text>
            </Pressable>
          </View>
        </View>
      </ImageBackground>
    </SafeAreaView>
  );
}
