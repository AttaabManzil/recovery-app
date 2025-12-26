import { ScrollView, View, Text, StyleSheet } from "react-native";

export default function RecoveryMetric() {
  return (
    <ScrollView
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <Text style={styles.title}>Recovery</Text>

      {/* Today Status */}
      <View style={styles.statusCard}>
        <Text style={styles.score}>76</Text>
        <Text style={styles.label}>Recovery Score</Text>
        <Text style={styles.status}>Below baseline today</Text>
      </View>

      {/* Contributors */}
      <Text style={styles.sectionTitle}>Contributing Factors</Text>

      <View style={styles.factorCard}>
        <Text style={styles.factorTitle}>HRV</Text>
        <Text style={styles.factorDescription}>
          Lower than your 7-day average.
        </Text>
      </View>

      <View style={styles.factorCard}>
        <Text style={styles.factorTitle}>Resting Heart Rate</Text>
        <Text style={styles.factorDescription}>
          Slightly elevated compared to baseline.
        </Text>
      </View>

      <View style={styles.factorCard}>
        <Text style={styles.factorTitle}>Sleep</Text>
        <Text style={styles.factorDescription}>
          Sleep duration and quality were below optimal.
        </Text>
      </View>

      {/* Insight */}
      <Text style={styles.sectionTitle}>What this means</Text>

      <View style={styles.insightCard}>
        <Text style={styles.insightText}>
          Your recovery is reduced likely due to increased training load combined
          with insufficient sleep. Prioritize rest, hydration, and light activity
          today to support recovery.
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
    marginTop: 8,
  },
  insightText: {
    fontSize: 14,
    lineHeight: 20,
  },
});
