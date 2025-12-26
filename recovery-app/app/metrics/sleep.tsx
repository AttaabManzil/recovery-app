import { ScrollView, View, Text, StyleSheet } from "react-native";

export default function SleepMetric() {
  return (
    <ScrollView
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <Text style={styles.title}>Sleep</Text>

      {/* Sleep Score */}
      <View style={styles.statusCard}>
        <Text style={styles.score}>68</Text>
        <Text style={styles.label}>Sleep Score</Text>
        <Text style={styles.status}>Below optimal last night</Text>
      </View>

      {/* Sleep Breakdown */}
      <Text style={styles.sectionTitle}>Sleep Breakdown</Text>

      <View style={styles.breakdownRow}>
        <View style={styles.breakdownCard}>
          <Text style={styles.breakdownValue}>6h 10m</Text>
          <Text style={styles.breakdownLabel}>Duration</Text>
        </View>

        <View style={styles.breakdownCard}>
          <Text style={styles.breakdownValue}>82%</Text>
          <Text style={styles.breakdownLabel}>Efficiency</Text>
        </View>
      </View>

      <View style={styles.breakdownCardFull}>
        <Text style={styles.breakdownValue}>Restless</Text>
        <Text style={styles.breakdownLabel}>Sleep Quality</Text>
      </View>

      {/* Contributors */}
      <Text style={styles.sectionTitle}>Contributing Factors</Text>

      <View style={styles.factorCard}>
        <Text style={styles.factorTitle}>Late Bedtime</Text>
        <Text style={styles.factorDescription}>
          Sleep onset was later than your usual schedule.
        </Text>
      </View>

      <View style={styles.factorCard}>
        <Text style={styles.factorTitle}>Elevated Heart Rate</Text>
        <Text style={styles.factorDescription}>
          Resting heart rate remained elevated overnight.
        </Text>
      </View>

      {/* Guidance */}
      <Text style={styles.sectionTitle}>What to do tonight</Text>

      <View style={styles.insightCard}>
        <Text style={styles.insightText}>
          Aim for an earlier bedtime tonight and reduce screen exposure at
          least one hour before sleep. Light stretching or breathwork may help
          improve sleep quality.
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
  score: {
    fontSize: 48,
    fontWeight: "700",
  },
  label: {
    fontSize: 14,
    marginTop: 4,
  },
  status: {
    fontSize: 14,
    marginTop: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 12,
  },
  breakdownRow: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 12,
  },
  breakdownCard: {
    flex: 1,
    backgroundColor: "#EFEFEF",
    borderRadius: 14,
    padding: 16,
    alignItems: "center",
  },
  breakdownCardFull: {
    backgroundColor: "#EFEFEF",
    borderRadius: 14,
    padding: 16,
    alignItems: "center",
    marginBottom: 16,
  },
  breakdownValue: {
    fontSize: 18,
    fontWeight: "600",
  },
  breakdownLabel: {
    fontSize: 12,
    marginTop: 4,
  },
  factorCard: {
    backgroundColor: "#EFEFEF",
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
  },
  factorTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 4,
  },
  factorDescription: {
    fontSize: 14,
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
