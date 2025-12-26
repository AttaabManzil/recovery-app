import { ScrollView, View, Text, StyleSheet } from "react-native";

export default function HRVMetric() {
  return (
    <ScrollView
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <Text style={styles.title}>HRV</Text>

      {/* Today HRV */}
      <View style={styles.statusCard}>
        <Text style={styles.score}>42 ms</Text>
        <Text style={styles.label}>Heart Rate Variability</Text>
        <Text style={styles.status}>Below your normal range</Text>
      </View>

      {/* Baseline Comparison */}
      <Text style={styles.sectionTitle}>Compared to your baseline</Text>

      <View style={styles.baselineCard}>
        <Text style={styles.baselineText}>
          Your average HRV over the past 7 days is lower than your usual level,
          suggesting increased stress or insufficient recovery.
        </Text>
      </View>

      {/* Influencing Factors */}
      <Text style={styles.sectionTitle}>Factors influencing HRV</Text>

      <View style={styles.factorCard}>
        <Text style={styles.factorTitle}>Training Load</Text>
        <Text style={styles.factorDescription}>
          Higher intensity sessions over the past few days may be suppressing HRV.
        </Text>
      </View>

      <View style={styles.factorCard}>
        <Text style={styles.factorTitle}>Sleep Quality</Text>
        <Text style={styles.factorDescription}>
          Short or restless sleep can reduce overnight HRV recovery.
        </Text>
      </View>

      <View style={styles.factorCard}>
        <Text style={styles.factorTitle}>Mental Stress</Text>
        <Text style={styles.factorDescription}>
          Cognitive or emotional stress impacts autonomic balance.
        </Text>
      </View>

      {/* Guidance */}
      <Text style={styles.sectionTitle}>What to do today</Text>

      <View style={styles.insightCard}>
        <Text style={styles.insightText}>
          Consider prioritizing recovery-focused activities today such as light
          movement, breathwork, hydration, and quality sleep. Avoid pushing
          intensity until HRV returns closer to baseline.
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
    fontSize: 42,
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
  baselineCard: {
    backgroundColor: "#EFEFEF",
    borderRadius: 14,
    padding: 16,
    marginBottom: 16,
  },
  baselineText: {
    fontSize: 14,
    lineHeight: 20,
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
