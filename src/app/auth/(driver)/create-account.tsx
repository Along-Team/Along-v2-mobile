import Input from "@/components/Input";
import {
  Feather,
  FontAwesome6,
  MaterialCommunityIcons,
  MaterialIcons,
} from "@expo/vector-icons";
import { Checkbox } from "expo-checkbox";
import { router } from "expo-router";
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

export default function CreateAccount() {
  const dimension = Dimensions.get("window");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [telephone, setTelephone] = useState("");
  const [terms, setTerms] = useState(false);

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
      <ScrollView>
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
          <Text style={{ color: "#404040" }}>Create Account</Text>
        </ImageBackground>
        <View
          style={{
            paddingHorizontal: 40,
            width: dimension.width,
            paddingTop: 20,
            gap: 30,
          }}
        >
          <Input
            setValue={setEmail}
            value={email}
            placeholder="Enter Email"
            label="Email"
          >
            <MaterialCommunityIcons name="email-outline" size={15} />
          </Input>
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
          <Input
            setValue={setTelephone}
            value={telephone}
            placeholder="Enter Telephone"
            label="Telephone"
          >
            <Feather name="smartphone" size={15} />
          </Input>
          <View style={{ flexDirection: "row", gap: 8, alignItems: "center" }}>
            <Checkbox
              value={terms}
              onValueChange={setTerms}
              color={terms ? "#FF8811" : undefined}
              aria-labelledby="terms"
              style={{
                borderWidth: 1.5,
                borderColor: "#FFD699",
              }}
            />
            <Text nativeID="terms" style={{ fontSize: 11, color: "#404040" }}>
              I accept the Terms and the Privacy Policy
            </Text>
          </View>
        </View>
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
              router.navigate("/auth/(driver)/create-account-otp");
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
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
