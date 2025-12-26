import { View, Text, StyleSheet, Pressable } from "react-native";
import { useRouter } from "expo-router";

export default function HomeScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      {/* Greeting */}
      <Text style={styles.greeting}>Good morning,</Text>
      <Text style={styles.name}>Attaab</Text>

      {/* Recovery Snapshot */}
      <View style={styles.recoveryCard}>
        <Text style={styles.recoveryScore}>76</Text>
        <Text style={styles.recoveryLabel}>Recovery Score</Text>
        <Text style={styles.recoveryStatus}>Below baseline today</Text>
      </View>

      {/* Insight */}
      <Text style={styles.insight}>
        Recovery is lower due to recent training load.
      </Text>

      {/* Quick Actions */}
      <View style={styles.actionsRow}>
        <Pressable
          style={({ pressed }) => [
            styles.actionCard,
            pressed && { opacity: 0.6 },
          ]}
          onPress={() => router.push("/today")}
        >
          <Text style={styles.actionText}>Go to Today</Text>
        </Pressable>

        <Pressable
          style={({ pressed }) => [
            styles.actionCard,
            pressed && { opacity: 0.6 },
          ]}
          onPress={() => router.push("/trends")}
        >
          <Text style={styles.actionText}>View Trends</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: "#FFFFFF",
  },
  greeting: {
    fontSize: 20,
    marginTop: 16,
  },
  name: {
    fontSize: 26,
    fontWeight: "600",
    marginBottom: 24,
  },
  recoveryCard: {
    backgroundColor: "#F2F2F2",
    borderRadius: 16,
    padding: 24,
    alignItems: "center",
    marginBottom: 16,
  },
  recoveryScore: {
    fontSize: 48,
    fontWeight: "700",
  },
  recoveryLabel: {
    fontSize: 14,
    marginTop: 4,
  },
  recoveryStatus: {
    fontSize: 14,
    marginTop: 8,
  },
  insight: {
    fontSize: 14,
    marginBottom: 24,
  },
  actionsRow: {
    flexDirection: "row",
    gap: 12,
  },
  actionCard: {
    flex: 1,
    backgroundColor: "#EAEAEA",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  actionText: {
    fontSize: 14,
    fontWeight: "500",
  },
});
