import Input from "@/components/Input";
import { FontAwesome6, MaterialIcons } from "@expo/vector-icons";
import { Checkbox } from "expo-checkbox";
import { Link, router } from "expo-router";
import React, { useState } from "react";
import {
  Dimensions,
  Image,
  ImageBackground,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Login() {
  const dimension = Dimensions.get("window");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [modal, setModal] = useState<"login" | "create" | "">("");

  return (
    <SafeAreaView
      onTouchStart={() => {
        setModal("");
      }}
      style={{
        backgroundColor: "white",
        flex: 1,
        alignItems: "center",
        position: "relative",
      }}
    >
      <ScrollView>
        <ImageBackground
          source={require("@/assets/images/auth-bg.png")}
          resizeMode="contain"
          style={{
            height: 300,
            width: dimension.width,
            justifyContent: "flex-end",
            alignItems: "center",
            paddingBottom: 50,
          }}
        >
          <Image
            source={require("@/assets/images/triip.png")}
            width={156}
            height={77}
          />
        </ImageBackground>
        <View
          style={{
            paddingHorizontal: 40,
            width: dimension.width,
            paddingTop: 40,
            gap: 20,
          }}
        >
          <Input
            setValue={setUsername}
            value={username}
            placeholder="Enter Username"
            label="Username"
          >
            <FontAwesome6 name="user" size={15} />
          </Input>
          <Input
            setValue={setPassword}
            value={password}
            placeholder="Enter Password"
            label="Password"
            password={true}
          >
            <MaterialIcons name="lock-outline" size={15} />
          </Input>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <View
              style={{ flexDirection: "row", gap: 8, alignItems: "center" }}
            >
              <Checkbox
                value={rememberMe}
                onValueChange={setRememberMe}
                color={rememberMe ? "#FF8811" : undefined}
                aria-labelledby="rememberMe"
                style={{
                  borderWidth: 1.5,
                  borderColor: "#FFD699",
                }}
              />
              <Text
                nativeID="rememberMe"
                style={{ fontSize: 11, color: "#404040" }}
              >
                Remember Me
              </Text>
            </View>
            <Link
              href="/auth/forgot-password"
              style={{ fontSize: 11, color: "#404040" }}
            >
              Forgot Your Password?
            </Link>
          </View>
        </View>
        {modal !== "" ? (
          <View
            style={{
              backgroundColor: "#ffffff90",
              height: dimension.height,
              width: dimension.width,
              position: "absolute",
              top: 40,
              left: 0,
              zIndex: 50,
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <View
              onTouchStart={(e) => {
                e.stopPropagation();
              }}
              style={{
                padding: 14,
                backgroundColor: "#eee",
                borderRadius: 20,
                gap: 14,
                width: 320,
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
          </View>
        ) : undefined}
        <View
          style={{
            width: dimension.width,
            alignItems: "center",
            justifyContent: "flex-end",
            paddingVertical: 80,
          }}
        >
          <Pressable
            onPress={() => {
              // setModal("login");
              router.navigate("/(driver)");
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
          <View style={{ flexDirection: "row", gap: 16, alignItems: "center" }}>
            <View
              style={{
                backgroundColor: "#EFEDED",
                height: 1,
                width: 127,
              }}
            ></View>
            <Text style={{ color: "#9D9D9D", fontSize: 14 }}>or</Text>
            <View
              style={{
                backgroundColor: "#EFEDED",
                height: 1,
                width: 127,
              }}
            ></View>
          </View>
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
              backgroundColor: "#fff",
              borderColor: "#EFEDED",
              borderWidth: 1,
              paddingHorizontal: 20,
              paddingVertical: 14,
            }}
          >
            <Text style={{ color: "#404040" }}>Create Account</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
