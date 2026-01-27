import Input from "@/components/Input";
import { AntDesign, Entypo, FontAwesome6, Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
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

export default function CreateAccountLicenseAndRegistration() {
  const dimension = Dimensions.get("window");
  const [name, setName] = useState("");
  const [id, setId] = useState("");
  const [date, setDate] = useState(
    new Date().toLocaleDateString() as unknown as Date,
  );
  const [image, setImage] = useState<string | null>(null);

  async function useCamera() {
    let result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      cameraType: ImagePicker.CameraType.front,
    });

    if (result.canceled === false) {
      setImage(result.assets[0].uri);
    }
  }

  async function selectImage() {
    let result = await ImagePicker.launchImageLibraryAsync({
      allowsEditing: true,
    });

    if (result.canceled === false) {
      setImage(result.assets[0].uri);
    }
  }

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
          </View>
          <Image
            source={require("@/assets/images/triip.png")}
            width={100}
            height={49}
            style={{ height: 49, width: 100 }}
          />
          <Text style={{ color: "#404040" }}>Licence and Registration</Text>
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
            setValue={setName}
            value={name}
            placeholder="Enter Name"
            label="Name"
          >
            <FontAwesome6 name="user" size={15} />
          </Input>
          <Input
            setValue={setId}
            value={id}
            placeholder="Enter ID Number"
            label="License ID Number"
          >
            <AntDesign name="credit-card" size={15} />
          </Input>
          <Input
            setDateValue={setDate}
            dateValue={date}
            placeholder="DD/MM/YYYY"
            label="Date of Expiration"
            date={true}
          >
            <AntDesign name="clock-circle" size={15} />
          </Input>
          <View
            style={{
              gap: 13,
            }}
          >
            <Text
              style={{
                fontSize: 11,
                fontWeight: 500,
                color: "#404040",
              }}
              nativeID="driversLicense"
            >
              Upload Driver&apos;s License
            </Text>
            <View
              aria-labelledby="driversLicense"
              style={{
                borderWidth: 6,
                borderColor: "#FF9F40",

                width: "100%",
                height: 274,
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              {image ? (
                <Image
                  source={{ uri: image }}
                  style={{
                    alignItems: "center",
                    justifyContent: "center",
                    width: "90%",
                    height: 230,
                  }}
                />
              ) : (
                <View
                  style={{
                    backgroundColor: "#F5F5F5",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "90%",
                    height: 230,
                  }}
                >
                  <Ionicons name="image-outline" size={24} color="black" />
                </View>
              )}
            </View>
            <View
              style={{
                justifyContent: "center",
                flexDirection: "row",
                alignItems: "center",
                gap: 15,
              }}
            >
              <Pressable
                onPress={useCamera}
                style={{
                  borderRadius: 13,
                  padding: 6,
                  backgroundColor: "#1A1528",
                  alignItems: "center",
                  justifyContent: "center",
                  width: 44,
                  height: 44,
                }}
              >
                <Entypo name="camera" size={20} color="white" />
              </Pressable>
              <Pressable
                onPress={selectImage}
                style={{
                  borderWidth: 1,
                  borderColor: "#1A1528",
                  borderRadius: 15,
                  paddingVertical: 15,
                  paddingHorizontal: 22,
                  width: dimension.width - 135,
                }}
              >
                <Text
                  style={{
                    fontSize: 13,
                    color: "#1A1528",
                    fontWeight: 700,
                    textAlign: "center",
                  }}
                >
                  Select Image
                </Text>
              </Pressable>
            </View>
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
            <Text style={{ color: "white" }}>Done</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
