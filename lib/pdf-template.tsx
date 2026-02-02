import React from "react";
import { Document, Page, Text, View, StyleSheet } from "@react-pdf/renderer";
import type { RunwayMetrics, FinancialInputs } from "./calculations";
import { SITE_CONFIG } from "./config";

// PDF Styles
const styles = StyleSheet.create({
  page: {
    padding: 40,
    backgroundColor: "#0a0a0b",
    color: "#fafafa",
    fontFamily: "Helvetica",
  },
  header: {
    marginBottom: 30,
    borderBottomWidth: 1,
    borderBottomColor: "#27272a",
    paddingBottom: 20,
  },
  logo: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#0df259",
    marginBottom: 4,
  },
  tagline: {
    fontSize: 10,
    color: "#71717a",
  },
  heroSection: {
    marginBottom: 30,
    padding: 24,
    backgroundColor: "#121214",
    borderRadius: 8,
  },
  runwayLabel: {
    fontSize: 10,
    color: "#71717a",
    textTransform: "uppercase",
    letterSpacing: 1,
    marginBottom: 8,
  },
  runwayValue: {
    fontSize: 48,
    fontWeight: "bold",
    color: "#0df259",
    marginBottom: 4,
  },
  runwayValueCritical: {
    fontSize: 48,
    fontWeight: "bold",
    color: "#ef4444",
    marginBottom: 4,
  },
  runwayUnit: {
    fontSize: 18,
    color: "#a1a1aa",
  },
  badge: {
    marginTop: 16,
    paddingVertical: 6,
    paddingHorizontal: 12,
    backgroundColor: "#0df25920",
    borderRadius: 4,
    alignSelf: "flex-start",
  },
  badgeText: {
    fontSize: 10,
    fontWeight: "bold",
    color: "#0df259",
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  badgeDead: {
    backgroundColor: "#ef444420",
  },
  badgeTextDead: {
    color: "#ef4444",
  },
  metricsGrid: {
    flexDirection: "row",
    marginBottom: 30,
    gap: 16,
  },
  metricCard: {
    flex: 1,
    padding: 16,
    backgroundColor: "#121214",
    borderRadius: 8,
  },
  metricLabel: {
    fontSize: 9,
    color: "#71717a",
    textTransform: "uppercase",
    letterSpacing: 0.5,
    marginBottom: 8,
  },
  metricValue: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#fafafa",
  },
  metricSubtext: {
    fontSize: 8,
    color: "#52525b",
    marginTop: 4,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: "bold",
    color: "#fafafa",
    marginBottom: 12,
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  inputsRow: {
    flexDirection: "row",
    marginBottom: 8,
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#27272a",
  },
  inputLabel: {
    flex: 1,
    fontSize: 10,
    color: "#a1a1aa",
  },
  inputValue: {
    fontSize: 10,
    fontWeight: "bold",
    color: "#fafafa",
  },
  footer: {
    position: "absolute",
    bottom: 40,
    left: 40,
    right: 40,
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: "#27272a",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  footerText: {
    fontSize: 9,
    color: "#52525b",
  },
  footerBrand: {
    fontSize: 10,
    fontWeight: "bold",
    color: "#0df259",
  },
});

interface PDFDocumentProps {
  inputs: FinancialInputs;
  metrics: RunwayMetrics;
}

const formatCurrency = (value: number): string => {
  if (value >= 1_000_000) return `$${(value / 1_000_000).toFixed(1)}M`;
  if (value >= 1_000) return `$${(value / 1_000).toFixed(0)}K`;
  return `$${value.toFixed(0)}`;
};

const formatDate = (date: Date | null): string => {
  if (!date) return "Never (Sustainable)";
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

export const RunwayPDFDocument = ({ inputs, metrics }: PDFDocumentProps) => {
  const runwayDisplay = metrics.runwayMonths === Infinity ? "∞" : metrics.runwayMonths.toFixed(1);

  const isCritical = metrics.stressScore === "critical";

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.logo}>{SITE_CONFIG.siteName}</Text>
          <Text style={styles.tagline}>Startup Runway Analysis</Text>
        </View>

        {/* Hero: Runway */}
        <View style={styles.heroSection}>
          <Text style={styles.runwayLabel}>Runway Remaining</Text>
          <View style={{ flexDirection: "row", alignItems: "baseline" }}>
            <Text style={isCritical ? styles.runwayValueCritical : styles.runwayValue}>{runwayDisplay}</Text>
            <Text style={styles.runwayUnit}>{metrics.runwayMonths === Infinity ? "" : " Months"}</Text>
          </View>
          <View style={metrics.isDefaultAlive ? styles.badge : [styles.badge, styles.badgeDead]}>
            <Text style={metrics.isDefaultAlive ? styles.badgeText : [styles.badgeText, styles.badgeTextDead]}>
              {metrics.isDefaultAlive ? "Default Alive" : "Default Dead"}
            </Text>
          </View>
        </View>

        {/* Metrics Grid */}
        <View style={styles.metricsGrid}>
          <View style={styles.metricCard}>
            <Text style={styles.metricLabel}>Zero Cash Date</Text>
            <Text style={styles.metricValue}>{formatDate(metrics.zeroCashDate)}</Text>
          </View>
          <View style={styles.metricCard}>
            <Text style={styles.metricLabel}>Survival Gap</Text>
            <Text style={styles.metricValue}>{metrics.survivalGap > 0 ? `+${formatCurrency(metrics.survivalGap)}` : "$0"}</Text>
            <Text style={styles.metricSubtext}>MRR needed to break even</Text>
          </View>
          <View style={styles.metricCard}>
            <Text style={styles.metricLabel}>Daily Burn</Text>
            <Text style={styles.metricValue}>{metrics.dailyBurn > 0 ? `-${formatCurrency(metrics.dailyBurn)}` : "$0"}</Text>
            <Text style={styles.metricSubtext}>Net daily cash outflow</Text>
          </View>
        </View>

        {/* Inputs Summary */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Financial Inputs</Text>
          <View style={styles.inputsRow}>
            <Text style={styles.inputLabel}>Cash on Hand</Text>
            <Text style={styles.inputValue}>{formatCurrency(inputs.cash)}</Text>
          </View>
          <View style={styles.inputsRow}>
            <Text style={styles.inputLabel}>Monthly Revenue (MRR)</Text>
            <Text style={styles.inputValue}>{formatCurrency(inputs.mrr)}</Text>
          </View>
          <View style={styles.inputsRow}>
            <Text style={styles.inputLabel}>Monthly Burn</Text>
            <Text style={styles.inputValue}>{formatCurrency(inputs.burn)}</Text>
          </View>
        </View>

        {/* Scenarios Applied */}
        {(inputs.expenseReduction > 0 || inputs.revenueGrowth > 0) && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Scenarios Applied</Text>
            {inputs.expenseReduction > 0 && (
              <View style={styles.inputsRow}>
                <Text style={styles.inputLabel}>Expense Reduction</Text>
                <Text style={styles.inputValue}>-{inputs.expenseReduction}%</Text>
              </View>
            )}
            {inputs.revenueGrowth > 0 && (
              <View style={styles.inputsRow}>
                <Text style={styles.inputLabel}>Revenue Growth</Text>
                <Text style={styles.inputValue}>+{inputs.revenueGrowth}%</Text>
              </View>
            )}
            <View style={styles.inputsRow}>
              <Text style={styles.inputLabel}>Effective Monthly Burn</Text>
              <Text style={styles.inputValue}>{formatCurrency(metrics.effectiveBurn)}</Text>
            </View>
            <View style={styles.inputsRow}>
              <Text style={styles.inputLabel}>Effective MRR</Text>
              <Text style={styles.inputValue}>{formatCurrency(metrics.effectiveMrr)}</Text>
            </View>
          </View>
        )}

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>Generated on {new Date().toLocaleDateString()}</Text>
          <Text style={styles.footerBrand}>Built with {SITE_CONFIG.siteName}</Text>
        </View>
      </Page>
    </Document>
  );
};
