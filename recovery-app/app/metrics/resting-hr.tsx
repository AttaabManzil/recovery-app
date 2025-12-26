import { ScrollView, View, Text, StyleSheet } from "react-native";

export default function RestingHRMetric() {
  return (
    <ScrollView
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <Text style={styles.title}>Resting Heart Rate</Text>

      {/* Today RHR */}
      <View style={styles.statusCard}>
        <Text style={styles.score}>58 bpm</Text>
        <Text style={styles.label}>Resting Heart Rate</Text>
        <Text style={styles.status}>Slightly elevated today</Text>
      </View>

      {/* Baseline Comparison */}
      <Text style={styles.sectionTitle}>Compared to your baseline</Text>

      <View style={styles.baselineCard}>
        <Text style={styles.baselineText}>
          Your resting heart rate is higher than your recent average. This can
          indicate accumulated fatigue, stress, or incomplete recovery.
        </Text>
      </View>

      {/* Influencing Factors */}
      <Text style={styles.sectionTitle}>Factors that affect Resting HR</Text>

      <View style={styles.factorCard}>
        <Text style={styles.factorTitle}>Training Load</Text>
        <Text style={styles.factorDescription}>
          Intense or frequent training sessions can temporarily elevate resting
          heart rate.
        </Text>
      </View>

      <View style={styles.factorCard}>
        <Text style={styles.factorTitle}>Sleep & Recovery</Text>
        <Text style={styles.factorDescription}>
          Poor sleep or insufficient recovery often results in higher resting HR.
        </Text>
      </View>

      <View style={styles.factorCard}>
        <Text style={styles.factorTitle}>Hydration & Illness</Text>
        <Text style={styles.factorDescription}>
          Dehydration or early signs of illness may increase resting heart rate.
        </Text>
      </View>

      {/* Guidance */}
      <Text style={styles.sectionTitle}>What to do today</Text>

      <View style={styles.insightCard}>
        <Text style={styles.insightText}>
          Consider reducing training intensity today and prioritizing hydration
          and sleep. If resting heart rate remains elevated for multiple days,
          additional rest may be beneficial.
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
