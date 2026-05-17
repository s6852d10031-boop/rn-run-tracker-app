import { supabase } from "@/services/supabase";
import Ionicons from "@expo/vector-icons/Ionicons";
import { router, useFocusEffect } from "expo-router";
import React, { useCallback, useState } from "react";
import {
    ActivityIndicator,
    FlatList,
    Image,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

interface RunItem {
  id: string;
  created_at: string;
  location: string;
  distance: number;
  time_of_day: string;
  run_date: string;
  image_url: string;
}

export default function Run() {
  const [runData, setRunData] = useState<RunItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const loadLatestData = async () => {
    try {
      setLoading(true);

      const { data, error } = await supabase
        .from("runs")
        .select("*")
        .order("run_date", { ascending: false });

      if (error) {
        throw error;
      }

      if (data) {
        setRunData(data as RunItem[]);
      }
    } catch (error) {
      console.error("Error fetching data from Supabase:", error);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadLatestData();
    }, []),
  );

  return (
    <View style={styles.container}>
      {/* ส่วนแสดงรูป Logo */}
      <Image
        source={require("@/assets/images/runlogo.png")}
        style={styles.runlogo}
      />

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#007AFF" />
        </View>
      ) : (
        <FlatList
          data={runData}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContainer}
          refreshing={loading}
          onRefresh={loadLatestData}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.card}
              onPress={() => router.push(`/${item.id}`)}
            >
              <View style={styles.cardLeft}>
                <Image
                  source={
                    item.image_url
                      ? { uri: item.image_url }
                      : require("@/assets/images/runlogo.png")
                  }
                  style={styles.cardImage}
                />
                <View style={styles.cardInfo}>
                  <Text style={styles.locationText}>{item.location}</Text>
                  <Text style={styles.dateText}>
                    {item.run_date} ({item.time_of_day})
                  </Text>
                </View>
              </View>
              <View style={styles.cardRight}>
                <Text style={styles.distanceText}>{item.distance} km</Text>
                <Ionicons name="chevron-forward" size={16} color="#ccc" />
              </View>
            </TouchableOpacity>
          )}
          ListEmptyComponent={
            <View style={styles.center}>
              <Text style={{ color: "#888" }}>ยังไม่มีบันทึกข้อมูลการวิ่ง</Text>
            </View>
          }
        />
      )}

      <TouchableOpacity
        style={styles.addBtn}
        onPress={() => router.push("/add")}
      >
        <Ionicons name="add" size={30} color="white" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  runlogo: {
    width: 125,
    height: 125,
    alignSelf: "center",
    marginTop: 50,
    marginBottom: 20,
  },
  listContainer: {
    paddingHorizontal: 15,
    paddingBottom: 100,
  },
  card: {
    backgroundColor: "#fff",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 12,
    borderRadius: 12,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  cardLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  cardImage: {
    width: 50,
    height: 50,
    borderRadius: 8,
    backgroundColor: "#eee",
  },
  cardInfo: {
    marginLeft: 12,
  },
  locationText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
  },
  dateText: {
    fontSize: 12,
    color: "#888",
    marginTop: 4,
  },
  cardRight: {
    flexDirection: "row",
    alignItems: "center",
  },
  distanceText: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#007AFF",
    marginRight: 6,
  },
  addBtn: {
    position: "absolute",
    bottom: 40,
    right: 30,
    width: 56,
    height: 56,
    backgroundColor: "#007AFF",
    borderRadius: 28,
    justifyContent: "center",
    alignItems: "center",
    elevation: 5,
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 4 },
  },
});
