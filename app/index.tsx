import { router } from "expo-router";

import React, { useEffect } from "react";

import { ActivityIndicator, Image, StyleSheet, Text, View } from "react-native";

export default function Index() {
  // หน่วงเวลาหน้าจอ 3 วินาที แล้วเปิดไป /run แบบย้อนกลับไม่ได้ -----

  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace("/run");
    }, 3000);

    return () => clearTimeout(timer);
  }, []); //--------------------------------------------------------

  return (
    <View style={styles.container}>
      {" "}
      <Image
        source={require("@/assets/images/runlogo.png")}
        style={styles.runlogo}
      />
      <Text style={styles.runtitle1}>Run Tracker</Text>{" "}
      <Text style={styles.runtitle2}>วิ่งเพื่อสุขภาพ</Text>{" "}
      <ActivityIndicator
        size="large"
        color="#5e5e5e"
        style={{ marginTop: 20 }}
      />{" "}
    </View>
  );
}

const styles = StyleSheet.create({
  runtitle2: {
    fontSize: 18,
    fontFamily: "Kanit_400Regular",
    color: "#4a4a4a",
  },
  runtitle1: {
    fontSize: 28,
    fontFamily: "Kanit_700Bold",
    color: "#0004ff",
  },
  runlogo: {
    width: 160,
    height: 160,
  },
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
