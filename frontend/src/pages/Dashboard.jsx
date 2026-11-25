import { useEffect, useState } from "react";

import {
  FileText,
  Layers,
  ClipboardList,
  CheckCircle,
  Clock,
  TrendingUp,
} from "lucide-react";

import {
  getDashboardSummary,
  getSchemeDistribution,
  getSchemes,
  getSubSchemeDistribution,
  getSubSchemes,
  getDistrictDistribution,
  getBenefitStatusDistribution,
  getRegistrationYearDistribution,
  getApplicationTrends,

  // Phase 14 APIs
  getDateAnalytics,
  getApprovalTrends,
  getVerificationTrends,
  getPaymentTrends,
  getAmountSummary,
  getSchemeAmountDistribution,
  // Phase 15 APIs
getDistrictRanking,
getDistrictSchemeDistribution,
getDistrictBenefitStatus,
getDistrictAmountDistribution,
getDistrictInsights,
} from "../services/dashboardService";

import KPICard from "../components/KPICard";

import SchemeDistributionChart from "../components/analytics/SchemeDistributionChart";
import SubSchemeDistributionChart from "../components/analytics/SubSchemeDistributionChart";
import DistrictDistributionChart from "../components/analytics/DistrictDistributionChart";
// Phase 15: District Analytics Components
import DistrictRankingChart from "../components/analytics/DistrictRankingChart";
import DistrictSchemeDistributionChart from "../components/analytics/DistrictSchemeDistributionChart";
import DistrictBenefitStatusChart from "../components/analytics/DistrictBenefitStatusChart";
import DistrictAmountDistributionChart from "../components/analytics/DistrictAmountDistributionChart";
import DistrictInsights from "../components/analytics/DistrictInsights";
import BenefitStatusChart from "../components/analytics/BenefitStatusChart";
import RegistrationYearChart from "../components/analytics/RegistrationYearChart";
import ApplicationTrendsChart from "../components/analytics/ApplicationTrendsChart";
import DateAnalytics from "../components/analytics/DateAnalytics";
import ApprovalTrendsChart from "../components/analytics/ApprovalTrendsChart";
import VerificationTrendsChart from "../components/analytics/VerificationTrendsChart";
import PaymentTrendsChart from "../components/analytics/PaymentTrendsChart";
import AmountSummary from "../components/analytics/AmountSummary";
import SchemeAmountDistributionChart from "../components/analytics/SchemeAmountDistributionChart";
import FilteredApplicationAnalytics from "../components/analytics/FilteredApplicationAnalytics";
import SchemePerformance from "../components/analytics/SchemePerformance";
import BenefitStatusAnalysis from "../components/analytics/BenefitStatusAnalysis";
// Phase 19: Application Processing Time Analysis
import ProcessingTimeAnalytics from "../components/analytics/ProcessingTimeAnalytics";
// Phase 20: Advanced Insights
import AdvancedInsights from "../components/analytics/AdvancedInsights";

function Dashboard() {
  const [summary, setSummary] = useState(null);

  // Existing analytics states
  const [schemeData, setSchemeData] = useState([]);
  const [subSchemeData, setSubSchemeData] = useState([]);
  const [districtData, setDistrictData] = useState([]);
  const [benefitStatusData, setBenefitStatusData] = useState([]);
  const [registrationYearData, setRegistrationYearData] = useState([]);
  const [applicationTrendsData, setApplicationTrendsData] = useState([]);

  // Phase 14 analytics states
  const [dateAnalytics, setDateAnalytics] = useState(null);
  const [approvalTrendsData, setApprovalTrendsData] = useState([]);
  const [verificationTrendsData, setVerificationTrendsData] = useState([]);
  const [paymentTrendsData, setPaymentTrendsData] = useState(null);
  const [amountSummary, setAmountSummary] = useState(null);
  const [schemeAmountData, setSchemeAmountData] = useState([]);
  // Phase 15 district analytics states
const [districtRankingData, setDistrictRankingData] = useState([]);
const [districtSchemeData, setDistrictSchemeData] = useState([]);
const [districtBenefitStatusData, setDistrictBenefitStatusData] = useState([]);
const [districtAmountData, setDistrictAmountData] = useState([]);
const [districtInsights, setDistrictInsights] = useState(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [
          summaryResponse,
          distributionResponse,
          schemesResponse,
          subDistributionResponse,
          subSchemesResponse,
          districtResponse,
          benefitStatusResponse,
          registrationYearResponse,
          applicationTrendsResponse,

          // Phase 14 responses
          dateAnalyticsResponse,
          approvalTrendsResponse,
          verificationTrendsResponse,
          paymentTrendsResponse,
          amountSummaryResponse,
          schemeAmountResponse,
          // Phase 15 responses
          districtRankingResponse,
          districtSchemeResponse,
          districtBenefitStatusResponse,
          districtAmountResponse,
          districtInsightsResponse,
        ] = await Promise.all([
          getDashboardSummary(),
          getSchemeDistribution(),
          getSchemes(),
          getSubSchemeDistribution(),
          getSubSchemes(),
          getDistrictDistribution(),
          getBenefitStatusDistribution(),
          getRegistrationYearDistribution(),
          getApplicationTrends(),

          // Phase 14 API requests
          getDateAnalytics(),
          getApprovalTrends(),
          getVerificationTrends(),
          getPaymentTrends(),
          getAmountSummary(),
          getSchemeAmountDistribution(),
          // Phase 15 API requests
          getDistrictRanking(),
          getDistrictSchemeDistribution(),
          getDistrictBenefitStatus(),
          getDistrictAmountDistribution(),
          getDistrictInsights(),
        ]);

        setSummary(summaryResponse.data);

        // Scheme distribution
        const schemeDistribution =
          distributionResponse.data.scheme_distribution;

        const schemes = schemesResponse.data.results;

        const mappedSchemeData = schemeDistribution.map((item) => {
          const scheme = schemes.find(
            (s) => s.scheme_code === item.scheme_code
          );

          return {
            scheme_name:
              scheme?.scheme_desc || `Scheme ${item.scheme_code}`,
            total_applications: item.total_applications,
          };
        });

        setSchemeData(mappedSchemeData);

        // Subscheme distribution
        const subSchemeDistribution =
          subDistributionResponse.data.subscheme_distribution;

        const subSchemes = subSchemesResponse.data.results;

        const mappedSubSchemeData = subSchemeDistribution.map((item) => {
          const subScheme = subSchemes.find(
            (s) =>
              s.scheme_code === item.scheme_code &&
              s.subscheme_code === item.subscheme_code
          );

          return {
            subscheme_name:
              subScheme?.subscheme_desc ||
              `Scheme ${item.scheme_code} - Subscheme ${item.subscheme_code}`,

            total_applications: item.total_applications,
          };
        });

        setSubSchemeData(mappedSubSchemeData);

        // District distribution
        setDistrictData(
          districtResponse.data.district_distribution
        );

        // Benefit status distribution
        setBenefitStatusData(
          benefitStatusResponse.data.status_distribution
        );

        // Registration year distribution
        setRegistrationYearData(
          registrationYearResponse.data.year_distribution
        );

        // Monthly application trends
        const mappedApplicationTrendsData =
          applicationTrendsResponse.data.application_trends
            .map((item) => ({
              ...item,
              applied_year: item.applied_date__year,
              applied_month: item.applied_date__month,
            }))
            .sort(
              (a, b) =>
                a.applied_year - b.applied_year ||
                a.applied_month - b.applied_month
            );

        setApplicationTrendsData(mappedApplicationTrendsData);

        // ==================================
        // PHASE 14: ADVANCED ANALYTICS
        // ==================================

        // Date analytics
        setDateAnalytics(dateAnalyticsResponse.data);

        // Approval trends
        setApprovalTrendsData(
          approvalTrendsResponse.data.approval_trends
        );

        // Verification trends
        setVerificationTrendsData(
          verificationTrendsResponse.data.verification_trends
        );

        // Payment trends
        setPaymentTrendsData(paymentTrendsResponse.data);

        // Amount summary
        setAmountSummary(
          amountSummaryResponse.data.amount_summary
        );

        // Scheme amount distribution
        setSchemeAmountData(
          schemeAmountResponse.data.scheme_amount_distribution
        );
        // ==================================
// PHASE 15: DISTRICT ANALYTICS
// ==================================

// District ranking
setDistrictRankingData(
  districtRankingResponse.data.district_ranking
);

// District-wise scheme distribution
setDistrictSchemeData(
  districtSchemeResponse.data.district_scheme_distribution
);

// District-wise benefit status
setDistrictBenefitStatusData(
  districtBenefitStatusResponse.data.district_benefit_status
);

// District-wise recorded amount distribution
setDistrictAmountData(
  districtAmountResponse.data.district_amount_distribution
);

// District insights
setDistrictInsights(
  districtInsightsResponse.data.district_insights
);

      } catch (err) {
        setError("Unable to connect to the Django backend.");
        console.error("Dashboard API Error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) {
    return <h2>Loading dashboard...</h2>;
  }

  if (error) {
    return <h2>{error}</h2>;
  }

  // Find the record with the highest application count
  const getTopRecord = (data, countField) => {
    if (!data.length) return null;

    return data.reduce((highest, current) =>
      current[countField] > highest[countField] ? current : highest
    );
  };

  // Calculate analytics insights
  const highestScheme = getTopRecord(
    schemeData,
    "total_applications"
  );

  const highestDistrict = getTopRecord(
    districtData,
    "total_applications"
  );

  const highestBenefitStatus = getTopRecord(
    benefitStatusData,
    "total_applications"
  );

  const highestRegistrationYear = getTopRecord(
    registrationYearData,
    "total_applications"
  );

  const peakApplicationMonth = getTopRecord(
    applicationTrendsData,
    "total_applications"
  );

  const monthName = peakApplicationMonth
    ? new Date(
        2000,
        peakApplicationMonth.applied_month - 1
      ).toLocaleString("en-IN", { month: "long" })
    : "N/A";

  // KPI cards
  const kpiData = [
    {
      title: "Total Applications",
      value: summary.total_applications.toLocaleString("en-IN"),
      icon: FileText,
      color: "purple",
      description: "Total registered applications",
    },
    {
      title: "Total Schemes",
      value: summary.total_schemes,
      icon: Layers,
      color: "blue",
      description: "Available welfare schemes",
    },
    {
      title: "Total Subschemes",
      value: summary.total_subschemes,
      icon: ClipboardList,
      color: "orange",
      description: "Available subschemes",
    },
    {
      title: "Approved Applications",
      value: summary.approved_applications.toLocaleString("en-IN"),
      icon: CheckCircle,
      color: "green",
      description: "Applications with approval dates",
    },
    {
      title: "Pending Applications",
      value: summary.pending_applications.toLocaleString("en-IN"),
      icon: Clock,
      color: "red",
      description: "Applications without approval dates",
    },
    {
      title: "Approval Rate",
      value: `${summary.approval_rate}%`,
      icon: TrendingUp,
      color: "teal",
      description: "Overall approval rate",
    },
  ];

  return (
    <div className="dashboard-content">

      {/* Dashboard Heading */}
      <div className="dashboard-heading">
        <h1>Labour Welfare Schemes Dashboard</h1>
        <p>Overview of labour welfare schemes and applications</p>
      </div>

      {/* KPI Section */}
      <section className="kpi-section">
        <div className="section-heading">
          <h2>Dashboard Overview</h2>
          <span>Key Performance Indicators</span>
        </div>

        <div className="kpi-grid">
          {kpiData.map((item) => (
            <KPICard key={item.title} {...item} />
          ))}
        </div>
      </section>

      {/* Phase 14: Date Analytics */}
      <section className="analytics-section">
        <div className="section-heading">
          <h2>Date Analytics</h2>
          <span>
            Availability of important application and processing dates
          </span>
        </div>

        <DateAnalytics data={dateAnalytics} />
      </section>

      {/* Phase 14: Approval Trends */}
      <section className="analytics-section">
        <div className="section-heading">
          <h2>Approval Trends</h2>
          <span>Monthly records grouped by approval date</span>
        </div>

        <div className="analytics-grid">
          <ApprovalTrendsChart data={approvalTrendsData} />
        </div>
      </section>

      {/* Phase 14: Verification Trends */}
        <section className="analytics-section">
        <div className="section-heading">
            <h2>Verification Trends</h2>
            <span>Monthly records grouped by verification date</span>
        </div>

        <div className="analytics-grid">
            <VerificationTrendsChart data={verificationTrendsData} />
        </div>
        </section>
        {/* Phase 14: Payment Trends */}
<section className="analytics-section">
  <div className="section-heading">
    <h2>Payment Trends</h2>
    <span>Monthly trends across two separate payment date fields</span>
  </div>

  <PaymentTrendsChart data={paymentTrendsData} />
</section>
{/* Phase 14: Recorded Amount Summary */}
<section className="analytics-section">
  <div className="section-heading">
    <h2>Recorded Amount Summary</h2>
    <span>Overview of recorded amount values across available records</span>
  </div>

  <AmountSummary data={amountSummary} />
</section>
{/* Phase 14: Scheme Amount Distribution */}
<section className="analytics-section">
  <div className="section-heading">
    <h2>Scheme Amount Distribution</h2>
    <span>Recorded amount distribution across different scheme codes</span>
  </div>

  <div className="analytics-grid">
    <SchemeAmountDistributionChart data={schemeAmountData} />
  </div>
</section>

      {/* Analytics Insights */}
      <section className="analytics-section">
        <div className="section-heading">
          <h2>Analytics Insights</h2>
          <span>Key findings from application data</span>
        </div>

        <div className="insights-grid">

          <div className="insight-card">
            <p className="insight-label">Highest Application Scheme</p>
            <h3>{highestScheme?.scheme_name || "N/A"}</h3>
            <span>
              {highestScheme
                ? `${highestScheme.total_applications.toLocaleString("en-IN")} applications`
                : "No data available"}
            </span>
          </div>

          <div className="insight-card">
            <p className="insight-label">Highest Application District</p>
            <h3>
              {highestDistrict
                ? `District Code ${highestDistrict.distcode}`
                : "N/A"}
            </h3>
            <span>
              {highestDistrict
                ? `${highestDistrict.total_applications.toLocaleString("en-IN")} applications`
                : "No data available"}
            </span>
          </div>

          <div className="insight-card">
            <p className="insight-label">Most Common Benefit Status</p>
            <h3>
              {highestBenefitStatus
                ? `Status Code ${highestBenefitStatus.benefit_status}`
                : "N/A"}
            </h3>
            <span>
              {highestBenefitStatus
                ? `${highestBenefitStatus.total_applications.toLocaleString("en-IN")} applications`
                : "No data available"}
            </span>
          </div>

          <div className="insight-card">
            <p className="insight-label">Highest Registration Year</p>
            <h3>{highestRegistrationYear?.reg_year || "N/A"}</h3>
            <span>
              {highestRegistrationYear
                ? `${highestRegistrationYear.total_applications.toLocaleString("en-IN")} applications`
                : "No data available"}
            </span>
          </div>

          <div className="insight-card">
            <p className="insight-label">Peak Application Month</p>
            <h3>
              {peakApplicationMonth
                ? `${monthName} ${peakApplicationMonth.applied_year}`
                : "N/A"}
            </h3>
            <span>
              {peakApplicationMonth
                ? `${peakApplicationMonth.total_applications.toLocaleString("en-IN")} applications`
                : "No data available"}
            </span>
          </div>

        </div>
      </section>

      {/* Scheme Analytics */}
      <section className="analytics-section">
        <div className="section-heading">
          <h2>Scheme Analytics</h2>
          <span>Application distribution by scheme</span>
        </div>

        <div className="analytics-grid">
          <SchemeDistributionChart data={schemeData} />
        </div>
      </section>

      {/* Subscheme Analytics */}
      <section className="analytics-section">
        <div className="section-heading">
          <h2>Subscheme Analytics</h2>
          <span>Application distribution by subscheme</span>
        </div>

        <div className="analytics-grid">
          <SubSchemeDistributionChart data={subSchemeData} />
        </div>
      </section>

      {/* District and Benefit Status Analytics */}
<div className="analytics-grid two-column">

  <section className="analytics-section">
    <div className="section-heading">
      <h2>District Analytics</h2>
      <span>Application distribution by district</span>
    </div>

    <div className="analytics-grid">
      <DistrictDistributionChart data={districtData} />
    </div>
  </section>

  <section className="analytics-section">
    <div className="section-heading">
      <h2>Benefit Status Analytics</h2>
      <span>Application distribution by benefit status code</span>
    </div>

    <div className="analytics-grid">
      <BenefitStatusChart data={benefitStatusData} />
    </div>
  </section>

</div>

{/* ================================== */}
{/* PHASE 15: DISTRICT ANALYTICS */}
{/* ================================== */}

{/* District Insights */}
<section className="analytics-section">
  <div className="section-heading">
    <h2>District Insights</h2>
    <span>Key findings from district-level application data</span>
  </div>

  <DistrictInsights data={districtInsights} />
</section>

{/* District Application Ranking */}
<section className="analytics-section">
  <div className="section-heading">
    <h2>District Application Ranking</h2>
    <span>Districts ranked by total applications</span>
  </div>

  <div className="analytics-grid">
    <DistrictRankingChart data={districtRankingData} />
  </div>
</section>

{/* District-wise Scheme Distribution */}
<section className="analytics-section">
  <div className="section-heading">
    <h2>District-wise Scheme Distribution</h2>
    <span>Comparison of scheme applications across districts</span>
  </div>

  <div className="analytics-grid">
    <DistrictSchemeDistributionChart data={districtSchemeData} />
  </div>
</section>

{/* District-wise Benefit Status */}
<section className="analytics-section">
  <div className="section-heading">
    <h2>District-wise Benefit Status</h2>
    <span>Comparison of benefit status codes across districts</span>
  </div>

  <div className="analytics-grid">
    <DistrictBenefitStatusChart data={districtBenefitStatusData} />
  </div>
</section>

{/* District-wise Recorded Amount */}
<section className="analytics-section">
  <div className="section-heading">
    <h2>District-wise Recorded Amount</h2>
    <span>Recorded amount distribution across districts</span>
  </div>

  <div className="analytics-grid">
    <DistrictAmountDistributionChart data={districtAmountData} />
  </div>
</section>
{/* Registration Year Analytics */}
<section className="analytics-section">
  <div className="section-heading">
    <h2>Registration Year Analytics</h2>
    <span>Application distribution across registration years</span>
  </div>

  <div className="analytics-grid">
    <RegistrationYearChart data={registrationYearData} />
  </div>
</section>

{/* Application Trends */}
<section className="analytics-section">
  <div className="section-heading">
    <h2>Application Trends</h2>
    <span>Monthly application trends over time</span>
  </div>

  <div className="analytics-grid">
    <ApplicationTrendsChart data={applicationTrendsData} />
  </div>
</section>
{/* ================================== */}
{/* PHASE 16: INTERACTIVE ANALYTICS */}
{/* ================================== */}

<FilteredApplicationAnalytics />

{/* ================================== */}
{/* PHASE 17: SCHEME PERFORMANCE */}
{/* ================================== */}

<section className="analytics-section">
  <div className="section-heading">
    <h2>Scheme Performance & Comparison</h2>
    <span>
      Detailed comparison of scheme applications and recorded amounts
    </span>
  </div>

        <SchemePerformance />
    </section>

    {/* ================================== */}
    {/* PHASE 18: BENEFIT STATUS ANALYSIS */}
    {/* ================================== */}

    <BenefitStatusAnalysis />
    {/* ================================== */}
{/* PHASE 19: PROCESSING TIME ANALYSIS */}
{/* ================================== */}

<ProcessingTimeAnalytics />
{/* Phase 20: Advanced Insights & Recommendations */}
<AdvancedInsights
  summary={summary}
  schemeData={schemeData}
  registrationYearData={registrationYearData}
  applicationTrendsData={applicationTrendsData}
  amountSummary={amountSummary}
/>

  </div>
  );
}

export default Dashboard;