import { AntDesign, Ionicons } from "@expo/vector-icons";
import DateTimePicker, {
  DateTimePickerAndroid,
} from "@react-native-community/datetimepicker";
import React, { PropsWithChildren, useState } from "react";
import {
  Dimensions,
  Platform,
  Pressable,
  Text,
  TextInput,
  View,
} from "react-native";

export default function Input({
  children,
  value,
  setValue,
  dateValue,
  setDateValue,
  label,
  placeholder,
  password = false,
  date = false,
}: PropsWithChildren & {
  value?: string;
  setValue?: (v: string) => void;
  dateValue?: Date;
  setDateValue?: (v: Date) => void;
  label: string;
  placeholder: string;
  password?: boolean;
  date?: boolean;
}) {
  const dimension = Dimensions.get("window");
  const [passwordHide, setPasswordHide] = useState(true);
  const [showDatePicker, setShowDatePicker] = useState(false);

  return (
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
        nativeID={label}
      >
        {label}
      </Text>
      <View
        aria-labelledby={label}
        style={{ flexDirection: "row", gap: 4, height: 48, width: "100%" }}
      >
        <View
          style={{
            borderTopLeftRadius: 13,
            borderBottomLeftRadius: 13,
            backgroundColor: "#FAFAFA",
            paddingHorizontal: 20,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {children}
        </View>
        <View
          style={{
            position: "relative",
            height: 48,
            width: dimension.width - 135,
            borderTopRightRadius: 13,
            borderBottomRightRadius: 13,
            backgroundColor: "#fafafa",
          }}
        >
          {date ? (
            <Pressable
              onPress={() => {
                if (Platform.OS === "android") {
                  if (showDatePicker === false) {
                    setShowDatePicker(true);
                    DateTimePickerAndroid.open({
                      mode: "date",
                      value: new Date(dateValue!),
                      is24Hour: true,
                      "aria-labelledby": label,
                      display: "default",
                      onChange: (_, date) => {
                        setDateValue?.(
                          new Date(
                            date!,
                          ).toLocaleDateString() as unknown as Date,
                        );
                      },
                    });
                  } else {
                    setShowDatePicker(false);
                    DateTimePickerAndroid.dismiss("date");
                  }
                } else {
                  setShowDatePicker((v) => !v);
                }
              }}
              style={{
                paddingLeft: 13,
                height: "100%",
                justifyContent: "center",
                width: password ? dimension.width - 200 : dimension.width - 150,
              }}
            >
              <Text style={{ color: "#555" }}>
                {dateValue ? String(dateValue) : placeholder}
              </Text>
            </Pressable>
          ) : (
            <TextInput
              value={value}
              onChangeText={setValue}
              placeholder={placeholder}
              secureTextEntry={password && passwordHide}
              style={{
                paddingLeft: 13,
                height: "100%",
                width: password ? dimension.width - 200 : dimension.width - 150,
              }}
            />
          )}
          {password ? (
            <Pressable
              style={{
                position: "absolute",
                right: 20,
                top: 16,
                height: 15,
                width: 40,
                alignItems: "center",
              }}
              onPress={() => {
                setPasswordHide((v) => !v);
              }}
            >
              {passwordHide ? (
                <Ionicons name="eye-outline" size={15} />
              ) : (
                <AntDesign name="eye-invisible" size={15} />
              )}
            </Pressable>
          ) : (
            ""
          )}
          {showDatePicker && Platform.OS === "ios" && (
            <DateTimePicker
              aria-labelledby={label}
              placeholderText={placeholder}
              value={new Date(dateValue!)}
              mode="date"
              is24Hour={true}
              display="default"
              onChange={(_, date) => {
                setDateValue?.(
                  new Date(date!).toLocaleDateString() as unknown as Date,
                );
              }}
              dateFormat="day month year"
            />
          )}
        </View>
      </View>
    </View>
  );
}
