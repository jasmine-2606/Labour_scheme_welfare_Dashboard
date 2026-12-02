import api from "./api";

// Dashboard summary
export const getDashboardSummary = () =>
  api.get("dashboard-summary/");

// Scheme analytics
export const getSchemeDistribution = () =>
  api.get("scheme-distribution/");

// Subscheme analytics
export const getSubSchemeDistribution = () =>
  api.get("subscheme-distribution/");

// District analytics
export const getDistrictDistribution = () =>
  api.get("district-distribution/");

// Benefit status analytics
export const getBenefitStatusDistribution = () =>
  api.get("benefit-status-distribution/");

// Registration trends
export const getRegistrationYearDistribution = () =>
  api.get("registration-year-distribution/");

// Application trends
export const getApplicationTrends = () =>
  api.get("application-trends/");

// Scheme list
export const getSchemes = () =>
  api.get("schemes/");

// Subscheme list
export const getSubSchemes = () =>
  api.get("subschemes/");

// Phase 14: Date analytics
export const getDateAnalytics = () =>
  api.get("date-analytics/");

// Phase 14: Approval trends
export const getApprovalTrends = () =>
  api.get("approval-trends/");

// Phase 14: Verification trends
export const getVerificationTrends = () =>
  api.get("verification-trends/");

// Phase 14: Payment trends
export const getPaymentTrends = () =>
  api.get("payment-trends/");

// Phase 14: Amount summary
export const getAmountSummary = () =>
  api.get("amount-summary/");

// Phase 14: Scheme amount distribution
export const getSchemeAmountDistribution = () =>
  api.get("scheme-amount-distribution/");

// Phase 15: District Ranking
export const getDistrictRanking = () =>
  api.get("district-ranking/");

// Phase 15: District-wise Scheme Distribution
export const getDistrictSchemeDistribution = () =>
  api.get("district-scheme-distribution/");

// Phase 15: District-wise Benefit Status
export const getDistrictBenefitStatus = () =>
  api.get("district-benefit-status/");

// Phase 15: District-wise Recorded Amount
export const getDistrictAmountDistribution = () =>
  api.get("district-amount-distribution/");

// Phase 15: District Insights
export const getDistrictInsights = () =>
  api.get("district-insights/");
// Phase 16: Interactive Application Analytics
export const getFilteredApplicationAnalytics = (filters = {}) =>
  api.get("filtered-application-analytics/", {
    params: filters,
  });
  // Phase 18: Benefit Status Analysis
export const getBenefitStatusAnalysis = (filters = {}) =>
  api.get("benefit-status-analysis/", {
    params: filters,
  });
// Phase 19: Application Processing Time Analysis
export const getProcessingTimeAnalytics = () =>
  api.get("processing-time-analytics/");