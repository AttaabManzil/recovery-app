import {
  ScrollView,
  View,
  Text,
  StyleSheet,
  Pressable,
} from "react-native";
import { useRouter } from "expo-router";

export default function TodayScreen() {
  const router = useRouter();

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <Text style={styles.title}>Today</Text>

      {/* Overall Status */}
      <View style={styles.statusCard}>
        <Text style={styles.statusScore}>76</Text>
        <Text style={styles.statusLabel}>Readiness</Text>
        <Text style={styles.statusMessage}>Below baseline</Text>
      </View>

      {/* Focus Areas */}
      <Text style={styles.sectionTitle}>Focus Areas</Text>

      {/* Recovery Focus */}
      <Pressable
        style={({ pressed }) => [
          styles.focusCard,
          pressed && { opacity: 0.6 },
        ]}
        onPress={() => router.push("/metrics/recovery")}
      >
        <Text style={styles.focusTitle}>Recovery</Text>
        <Text style={styles.focusDescription}>
          Prioritize rest and reduce intensity today.
        </Text>
      </Pressable>

      {/* Sleep Focus */}
      <Pressable
        style={({ pressed }) => [
          styles.focusCard,
          pressed && { opacity: 0.6 },
        ]}
        onPress={() => router.push("/metrics/sleep")}
      >
        <Text style={styles.focusTitle}>Sleep</Text>
        <Text style={styles.focusDescription}>
          Sleep quality was below average last night.
        </Text>
      </Pressable>

      {/* Metrics Snapshot */}
      <Text style={styles.sectionTitle}>Key Metrics</Text>

      <View style={styles.metricsRow}>
        <Pressable
          style={({ pressed }) => [
            styles.metricCard,
            pressed && { opacity: 0.6 },
          ]}
          onPress={() => router.push("/metrics/hrv")}
        >
          <Text style={styles.metricValue}>42 ms</Text>
          <Text style={styles.metricLabel}>HRV</Text>
        </Pressable>

        <Pressable
          style={({ pressed }) => [
            styles.metricCard,
            pressed && { opacity: 0.6 },
          ]}
          onPress={() => router.push("/metrics/resting-hr")}
        >
          <Text style={styles.metricValue}>58 bpm</Text>
          <Text style={styles.metricLabel}>Resting HR</Text>
        </Pressable>
      </View>

      {/* Insight */}
      <View style={styles.insightCard}>
        <Text style={styles.insightText}>
          Increased training load over the past 3 days may be impacting recovery.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 24,
    backgroundColor: "#FFFFFF",
  },
  title: {
    fontSize: 28,
    fontWeight: "600",
    marginBottom: 16,
  },
  statusCard: {
    backgroundColor: "#F2F2F2",
    borderRadius: 16,
    padding: 24,
    alignItems: "center",
    marginBottom: 24,
  },
  statusScore: {
    fontSize: 48,
    fontWeight: "700",
  },
  statusLabel: {
    fontSize: 14,
    marginTop: 4,
  },
  statusMessage: {
    fontSize: 14,
    marginTop: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 12,
  },
  focusCard: {
    backgroundColor: "#EFEFEF",
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
  },
  focusTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 4,
  },
  focusDescription: {
    fontSize: 14,
  },
  metricsRow: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 16,
  },
  metricCard: {
    flex: 1,
    backgroundColor: "#F5F5F5",
    borderRadius: 14,
    padding: 16,
    alignItems: "center",
  },
  metricValue: {
    fontSize: 18,
    fontWeight: "600",
  },
  metricLabel: {
    fontSize: 12,
    marginTop: 4,
  },
  insightCard: {
    backgroundColor: "#EAEAEA",
    borderRadius: 14,
    padding: 16,
    marginBottom: 24,
  },
  insightText: {
    fontSize: 14,
    lineHeight: 20,
  },
});
