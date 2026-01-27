import Input from "@/components/Input";
import { AntDesign, FontAwesome6 } from "@expo/vector-icons";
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

export default function CreateAccountVehicleInformation() {
  const dimension = Dimensions.get("window");
  const [name, setName] = useState("");
  const [plateNumber, setPlateNumber] = useState("");
  const [vehicleType, setVehicleType] = useState("");
  const [vehicleColour, setVehicleColour] = useState("");
  const [date, setDate] = useState(
    new Date().toLocaleDateString() as unknown as Date,
  );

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
          </View>
          <Image
            source={require("@/assets/images/triip.png")}
            width={100}
            height={49}
            style={{ height: 49, width: 100 }}
          />
          <Text style={{ color: "#404040" }}>Vehicle Information</Text>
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
            placeholder="Enter Name of Vehicle Owner"
            label="Name of Vehicle Owner"
          >
            <FontAwesome6 name="user" size={15} />
          </Input>
          <Input
            setValue={setPlateNumber}
            value={plateNumber}
            placeholder="Enter Plate Number"
            label="Plate Number"
          >
            <AntDesign name="credit-card" size={15} />
          </Input>
          <Input
            setValue={setVehicleType}
            value={vehicleType}
            placeholder="Enter Vehicle Type"
            label="Vehicle Type"
          >
            <AntDesign name="car" size={15} />
          </Input>
          <Input
            setValue={setVehicleColour}
            value={vehicleColour}
            placeholder="Enter Vehicle Colour"
            label="Vehicle Colour"
          >
            <AntDesign name="edit" size={15} />
          </Input>
          <Input
            setDateValue={setDate}
            dateValue={date}
            placeholder="DD/MM/YYYY"
            label="Choose Inspection Date"
            date={true}
          >
            <AntDesign name="clock-circle" size={15} />
          </Input>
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
              router.navigate(
                "/auth/(driver)/create-account-license-and-registration",
              );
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
            <Text style={{ color: "white" }}>Book Inspection</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
