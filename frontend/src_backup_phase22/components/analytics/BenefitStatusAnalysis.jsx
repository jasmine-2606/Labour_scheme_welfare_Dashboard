import { useEffect, useMemo, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

import {
  getBenefitStatusAnalysis,
  getSchemes,
} from "../../services/dashboardService";

const STATUS_COLORS = [
  "#7353ba",
  "#e59b35",
  "#3b82b9",
  "#269b83",
  "#d46b79",
  "#8b79c9",
  "#64748b",
  "#c28a45",
  "#4b9baf",
];

function BenefitStatusAnalysis() {
  const [analytics, setAnalytics] = useState(null);
  const [schemes, setSchemes] = useState([]);
  const [filters, setFilters] = useState({
    scheme_code: "",
    reg_year: "",
    benefit_status: "",
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadInitialData = async () => {
      try {
        setLoading(true);
        setError("");

        const [analyticsResponse, schemesResponse] = await Promise.all([
          getBenefitStatusAnalysis(),
          getSchemes(),
        ]);

        setAnalytics(analyticsResponse.data);

        const schemeData =
          schemesResponse.data?.results ?? schemesResponse.data ?? [];

        setSchemes(Array.isArray(schemeData) ? schemeData : []);
      } catch (err) {
        console.error("Benefit status analytics error:", err);
        setError("Unable to load benefit status analytics.");
      } finally {
        setLoading(false);
      }
    };

    loadInitialData();
  }, []);

  const loadAnalytics = async (activeFilters = {}) => {
    try {
      setLoading(true);
      setError("");

      const params = Object.fromEntries(
        Object.entries(activeFilters).filter(([, value]) => value !== "")
      );

      const response = await getBenefitStatusAnalysis(params);
      setAnalytics(response.data);
    } catch (err) {
      console.error("Benefit status filter error:", err);
      setError("Unable to apply filters. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (event) => {
    const { name, value } = event.target;

    setFilters((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleApply = () => {
    loadAnalytics(filters);
  };

  const handleClear = () => {
    const clearedFilters = {
      scheme_code: "",
      reg_year: "",
      benefit_status: "",
    };

    setFilters(clearedFilters);
    loadAnalytics(clearedFilters);
  };

  const schemeNames = useMemo(() => {
    return Object.fromEntries(
      schemes.map((scheme) => [
        String(scheme.scheme_code),
        scheme.scheme_desc,
      ])
    );
  }, [schemes]);

  const statusCodes = useMemo(() => {
    return analytics?.status_distribution
      ?.map((item) => item.benefit_status)
      .sort((a, b) => a - b) ?? [];
  }, [analytics]);

  

  const yearOptions = useMemo(() => {
    const years = new Set(
      analytics?.year_status_distribution?.map((item) => item.reg_year) ?? []
    );

    return [...years].sort((a, b) => a - b);
  }, [analytics]);

  const schemeChartData = useMemo(() => {
    const rows = analytics?.scheme_status_distribution ?? [];
    const codes = [...new Set(rows.map((item) => item.scheme_code))].sort(
      (a, b) => a - b
    );
    const statuses = [
      ...new Set(rows.map((item) => item.benefit_status)),
    ].sort((a, b) => a - b);

    return {
      statuses,
      data: codes.map((code) => {
        const row = {
          scheme: schemeNames[String(code)] || `Scheme ${code}`,
        };

        statuses.forEach((status) => {
          const match = rows.find(
            (item) =>
              item.scheme_code === code &&
              item.benefit_status === status
          );

          row[`status_${status}`] = match
            ? match.total_applications
            : null;
        });

        return row;
      }),
    };
  }, [analytics, schemeNames]);

  const yearChartData = useMemo(() => {
    const rows = analytics?.year_status_distribution ?? [];
    const years = [...new Set(rows.map((item) => item.reg_year))].sort(
      (a, b) => a - b
    );
    const statuses = [
      ...new Set(rows.map((item) => item.benefit_status)),
    ].sort((a, b) => a - b);

    return {
      statuses,
      data: years.map((year) => {
        const row = { year: String(year) };

        statuses.forEach((status) => {
          const match = rows.find(
            (item) =>
              item.reg_year === year &&
              item.benefit_status === status
          );

          row[`status_${status}`] = match
            ? match.total_applications
            : null;
        });

        return row;
      }),
    };
  }, [analytics]);

  const statusTotal = (analytics?.status_distribution ?? []).reduce(
    (sum, item) => sum + item.total_applications,
    0
  );

  const statusPieData = (analytics?.status_distribution ?? []).map(
    (item) => ({
      name: `Status ${item.benefit_status}`,
      value: item.total_applications,
      percentage:
        statusTotal > 0
          ? ((item.total_applications / statusTotal) * 100).toFixed(2)
          : "0.00",
    })
  );

  const formatNumber = (value) =>
    Number(value).toLocaleString("en-IN");

  if (loading && !analytics) {
    return (
      <section className="analytics-section">
        <div className="analytics-card">
          <p>Loading benefit status analytics...</p>
        </div>
      </section>
    );
  }

  if (error && !analytics) {
    return (
      <section className="analytics-section">
        <div className="analytics-card">
          <p className="filter-error">{error}</p>
        </div>
      </section>
    );
  }

  if (!analytics) return null;

  const highestStatus = analytics.highest_volume_status;

  return (
    <section className="analytics-section benefit-status-analysis">
      <div className="analytics-section-heading">
        <div>
          <h2>Application &amp; Benefit Status Analysis</h2>
          <p>
            Explore application status patterns across schemes and
            registration years.
          </p>
        </div>
      </div>

      <div className="application-filter-card">
        <h3>Filter Status Analytics</h3>

        <div className="application-filter-grid">
          <div className="filter-field">
            <label htmlFor="status-scheme-filter">Scheme</label>
            <select
              id="status-scheme-filter"
              name="scheme_code"
              value={filters.scheme_code}
              onChange={handleFilterChange}
            >
              <option value="">All Schemes</option>
              {schemes.map((scheme) => (
                <option
                  key={scheme.scheme_code}
                  value={scheme.scheme_code}
                >
                  {scheme.scheme_desc || `Scheme ${scheme.scheme_code}`}
                </option>
              ))}
            </select>
          </div>

          <div className="filter-field">
            <label htmlFor="status-year-filter">Registration Year</label>
            <select
              id="status-year-filter"
              name="reg_year"
              value={filters.reg_year}
              onChange={handleFilterChange}
            >
              <option value="">All Years</option>
              {yearOptions.map((year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
            </select>
          </div>

          <div className="filter-field">
            <label htmlFor="status-code-filter">Benefit Status Code</label>
            <select
              id="status-code-filter"
              name="benefit_status"
              value={filters.benefit_status}
              onChange={handleFilterChange}
            >
              <option value="">All Status Codes</option>
              {statusCodes.map((status) => (
                <option key={status} value={status}>
                  Status {status}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="filter-actions">
          <button type="button" onClick={handleApply}>
            Apply Filters
          </button>
          <button
            type="button"
            className="filter-clear-button"
            onClick={handleClear}
          >
            Clear Filters
          </button>
        </div>

        {error && <p className="filter-error">{error}</p>}
      </div>

      <div className="status-overview-grid">
        <div className="status-overview-card">
          <span>Total Applications</span>
          <strong>{formatNumber(analytics.total_applications)}</strong>
        </div>

        <div className="status-overview-card">
          <span>Visible Status Categories</span>
          <strong>{analytics.status_categories}</strong>
        </div>

        <div className="status-overview-card">
          <span>Highest-Volume Status Code</span>
          <strong>
            {highestStatus
              ? `Status ${highestStatus.benefit_status}`
              : "N/A"}
          </strong>
        </div>

        <div className="status-overview-card">
          <span>Applications in Highest-Volume Status</span>
          <strong>
            {highestStatus
              ? formatNumber(highestStatus.total_applications)
              : "N/A"}
          </strong>
        </div>
      </div>

      <div className="analytics-grid">
        <div className="analytics-card">
          <div className="analytics-card-header">
            <h3>Benefit Status Distribution</h3>
            <p>Share among status groups displayed in this chart</p>
          </div>

          <ResponsiveContainer width="100%" height={340}>
            <PieChart>
              <Pie
                data={statusPieData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={105}
              >
                {statusPieData.map((entry, index) => (
                  <Cell
                    key={entry.name}
                    fill={STATUS_COLORS[index % STATUS_COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip
                formatter={(value, name, item) => [
                  `${formatNumber(value)} (${item.payload.percentage}%)`,
                  name,
                ]}
              />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="analytics-card">
          <div className="analytics-card-header">
            <h3>Scheme-wise Status Comparison</h3>
            <p>Application counts by scheme and benefit status code</p>
          </div>

          <ResponsiveContainer width="100%" height={380}>
            <BarChart
              data={schemeChartData.data}
              margin={{ top: 10, right: 20, left: 10, bottom: 55 }}
            >
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis
                dataKey="scheme"
                angle={-20}
                textAnchor="end"
                interval={0}
                height={75}
                tick={{ fontSize: 11 }}
              />
              <YAxis tickFormatter={formatNumber} />
              <Tooltip formatter={formatNumber} />
              <Legend />
              {schemeChartData.statuses.map((status, index) => (
                <Bar
                  key={status}
                  dataKey={`status_${status}`}
                  name={`Status ${status}`}
                  fill={STATUS_COLORS[index % STATUS_COLORS.length]}
                />
              ))}
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className="analytics-card">
  <div className="analytics-card-header">
    <h3>Registration Year-wise Application Distribution</h3>
    <p>Total recorded applications for each registration year</p>
  </div>

  <ResponsiveContainer width="100%" height={320}>
    <BarChart
      data={yearApplicationChartData}
      margin={{ top: 10, right: 25, left: 15, bottom: 10 }}
    >
      <CartesianGrid strokeDasharray="3 3" vertical={false} />
      <XAxis dataKey="year" />
      <YAxis tickFormatter={formatNumber} />
      <Tooltip formatter={formatNumber} />
      <Bar
        dataKey="total_applications"
        name="Total Applications"
        fill="#7353ba"
        radius={[5, 5, 0, 0]}
      />
    </BarChart>
  </ResponsiveContainer>
</div>

      <div className="analytics-card">
        <div className="analytics-card-header">
          <h3>Registration Year-wise Status Comparison</h3>
          <p>Application counts by registration year and status code</p>
        </div>

        <ResponsiveContainer width="100%" height={390}>
          <BarChart
            data={yearChartData.data}
            margin={{ top: 10, right: 25, left: 15, bottom: 10 }}
          >
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="year" />
            <YAxis tickFormatter={formatNumber} />
            <Tooltip formatter={formatNumber} />
            <Legend />
            {yearChartData.statuses.map((status, index) => (
              <Bar
                key={status}
                dataKey={`status_${status}`}
                name={`Status ${status}`}
                fill={STATUS_COLORS[index % STATUS_COLORS.length]}
              />
            ))}
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="analytics-card">
        <div className="analytics-card-header">
          <h3>Status Distribution Details</h3>
          <p>
            Percentages are calculated from the visible status groups only.
            Groups below 20 records are suppressed.
          </p>
        </div>

        <div className="scheme-performance-table-card">
          <div className="table-responsive">
            <table className="scheme-performance-table">
              <thead>
                <tr>
                  <th>Benefit Status Code</th>
                  <th>Total Applications</th>
                  <th>Share of Visible Records</th>
                </tr>
              </thead>
              <tbody>
                {(analytics.status_distribution ?? []).map((item) => (
                  <tr key={item.benefit_status}>
                    <td>Status {item.benefit_status}</td>
                    <td>{formatNumber(item.total_applications)}</td>
                    <td>
                      {statusTotal > 0
                        ? `${(
                            (item.total_applications / statusTotal) *
                            100
                          ).toFixed(2)}%`
                        : "N/A"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}

export default BenefitStatusAnalysis;