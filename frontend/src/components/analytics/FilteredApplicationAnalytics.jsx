import { useEffect, useMemo, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import {
  getFilteredApplicationAnalytics,
  getSchemes,
  getSubSchemes,
  getDistrictDistribution,
  getRegistrationYearDistribution,
  getBenefitStatusDistribution,
} from "../../services/dashboardService";

function AnalyticsChart({ title, description, data, labelKey, color }) {
  const chartData = (data || []).map((item) => ({
    ...item,
    chart_label: String(item[labelKey] ?? "Unknown"),
  }));

  return (
    <div className="analytics-card">
      <div className="analytics-card-header">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>

      {chartData.length > 0 ? (
        <ResponsiveContainer width="100%" height={320}>
          <BarChart
            data={chartData}
            margin={{ top: 15, right: 20, left: 10, bottom: 25 }}
          >
            <CartesianGrid strokeDasharray="3 3" vertical={false} />

            <XAxis
              dataKey="chart_label"
              tick={{ fontSize: 11 }}
              angle={-25}
              textAnchor="end"
              interval={0}
            />

            <YAxis />

            <Tooltip
              formatter={(value) => [
                Number(value).toLocaleString("en-IN"),
                "Applications",
              ]}
            />

            <Bar
              dataKey="total_applications"
              fill={color}
              radius={[5, 5, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      ) : (
        <p>No chart groups meet the minimum display threshold.</p>
      )}
    </div>
  );
}

function FilteredApplicationAnalytics() {
  const [schemes, setSchemes] = useState([]);
  const [subSchemes, setSubSchemes] = useState([]);
  const [districts, setDistricts] = useState([]);
  const [years, setYears] = useState([]);
  const [statuses, setStatuses] = useState([]);

  const [filters, setFilters] = useState({
    scheme_code: "",
    subscheme_code: "",
    distcode: "",
    reg_year: "",
    benefit_status: "",
  });

  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Load filter options and initial analytics
  useEffect(() => {
    const loadFilterOptions = async () => {
      try {
        const [
          schemesResponse,
          subSchemesResponse,
          districtsResponse,
          yearsResponse,
          statusesResponse,
          analyticsResponse,
        ] = await Promise.all([
          getSchemes(),
          getSubSchemes(),
          getDistrictDistribution(),
          getRegistrationYearDistribution(),
          getBenefitStatusDistribution(),
          getFilteredApplicationAnalytics(),
        ]);

        setAnalytics(analyticsResponse.data);

        setSchemes(schemesResponse.data.results || []);
        setSubSchemes(subSchemesResponse.data.results || []);

        setDistricts(
          districtsResponse.data.district_distribution || []
        );

        setYears(
          yearsResponse.data.year_distribution || []
        );

        setStatuses(
          statusesResponse.data.status_distribution || []
        );
      } catch (err) {
        console.error("Filter options error:", err);
        setError("Unable to load application analytics or filter options.");
      } finally {
        setLoading(false);
      }
    };

    loadFilterOptions();
  }, []);

  // Subscheme options depend on selected scheme
  const availableSubSchemes = useMemo(() => {
    if (!filters.scheme_code) return [];

    return subSchemes.filter(
      (item) =>
        String(item.scheme_code) === String(filters.scheme_code)
    );
  }, [filters.scheme_code, subSchemes]);

  // Load filtered analytics
  const loadAnalytics = async (selectedFilters = {}) => {
    setLoading(true);
    setError("");

    try {
      const response = await getFilteredApplicationAnalytics(
        selectedFilters
      );

      setAnalytics(response.data);
    } catch (err) {
      console.error("Filtered analytics error:", err);
      setError("Unable to load filtered application analytics.");
    } finally {
      setLoading(false);
    }
  };

  // Handle filter changes
  const handleChange = (event) => {
    const { name, value } = event.target;

    setFilters((previous) => ({
      ...previous,
      [name]: value,
      ...(name === "scheme_code" ? { subscheme_code: "" } : {}),
    }));
  };

  // Apply selected filters
  const handleApply = () => {
    const selectedFilters = Object.fromEntries(
      Object.entries(filters).filter(([, value]) => value !== "")
    );

    loadAnalytics(selectedFilters);
  };

  // Clear all filters
  const handleClear = () => {
    const emptyFilters = {
      scheme_code: "",
      subscheme_code: "",
      distcode: "",
      reg_year: "",
      benefit_status: "",
    };

    setFilters(emptyFilters);
    loadAnalytics();
  };

  return (
    <section className="analytics-section">
      <div className="section-heading">
        <h2>Interactive Application Analytics</h2>
        <span>
          Explore application data using multiple filters
        </span>
      </div>

      {/* Filter Panel */}
      <div className="analytics-card">
        <div className="analytics-card-header">
          <h3>Application Filters</h3>
          <p>Select one or more filters to analyse applications.</p>
        </div>

        <div className="application-filter-grid">
          <div className="filter-field">
            <label htmlFor="scheme_code">Scheme</label>

            <select
              id="scheme_code"
              name="scheme_code"
              value={filters.scheme_code}
              onChange={handleChange}
            >
              <option value="">All Schemes</option>

              {schemes.map((scheme) => (
                <option
                  key={scheme.scheme_code}
                  value={scheme.scheme_code}
                >
                  {scheme.scheme_desc} (Code {scheme.scheme_code})
                </option>
              ))}
            </select>
          </div>

          <div className="filter-field">
            <label htmlFor="subscheme_code">Subscheme</label>

            <select
              id="subscheme_code"
              name="subscheme_code"
              value={filters.subscheme_code}
              onChange={handleChange}
              disabled={!filters.scheme_code}
            >
              <option value="">All Subschemes</option>

              {availableSubSchemes.map((subscheme) => (
                <option
                  key={`${subscheme.scheme_code}-${subscheme.subscheme_code}`}
                  value={subscheme.subscheme_code}
                >
                  {subscheme.subscheme_desc} (Code {subscheme.subscheme_code})
                </option>
              ))}
            </select>
          </div>

          <div className="filter-field">
            <label htmlFor="distcode">District Code</label>

            <select
              id="distcode"
              name="distcode"
              value={filters.distcode}
              onChange={handleChange}
            >
              <option value="">All Districts</option>

              {districts.map((item) => (
                <option key={item.distcode} value={item.distcode}>
                  District {item.distcode}
                </option>
              ))}
            </select>
          </div>

          <div className="filter-field">
            <label htmlFor="reg_year">Registration Year</label>

            <select
              id="reg_year"
              name="reg_year"
              value={filters.reg_year}
              onChange={handleChange}
            >
              <option value="">All Years</option>

              {years.map((item) => (
                <option key={item.reg_year} value={item.reg_year}>
                  {item.reg_year}
                </option>
              ))}
            </select>
          </div>

          <div className="filter-field">
            <label htmlFor="benefit_status">
              Benefit Status Code
            </label>

            <select
              id="benefit_status"
              name="benefit_status"
              value={filters.benefit_status}
              onChange={handleChange}
            >
              <option value="">All Statuses</option>

              {statuses.map((item) => (
                <option
                  key={item.benefit_status}
                  value={item.benefit_status}
                >
                  Status {item.benefit_status}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="filter-actions">
          <button
            type="button"
            className="filter-apply-button"
            onClick={handleApply}
            disabled={loading}
          >
            Apply Filters
          </button>

          <button
            type="button"
            className="filter-clear-button"
            onClick={handleClear}
            disabled={loading}
          >
            Clear Filters
          </button>
        </div>
      </div>

      {error && <div className="filter-error">{error}</div>}

      {loading ? (
        <div className="analytics-card">
          <p>Loading application analytics...</p>
        </div>
      ) : (
        analytics && (
          <>
            {/* Matching Applications */}
            <div className="analytics-card filtered-result-card">
              <span>Matching Applications</span>

              <h2>
                {analytics.total_applications.toLocaleString("en-IN")}
              </h2>

              <p>Applications matching the selected filters</p>
            </div>

            {/* Filtered Charts */}
            <div className="analytics-grid">
              <AnalyticsChart
                title="Scheme Distribution"
                description="Applications grouped by scheme code"
                data={analytics.scheme_distribution}
                labelKey="scheme_code"
                color="#4b2e83"
              />

              <AnalyticsChart
                title="District Distribution"
                description="Applications grouped by district code"
                data={analytics.district_distribution}
                labelKey="distcode"
                color="#269b91"
              />

              <AnalyticsChart
                title="Registration Year Distribution"
                description="Applications grouped by registration year"
                data={analytics.registration_year_distribution}
                labelKey="reg_year"
                color="#5684c7"
              />

              <AnalyticsChart
                title="Benefit Status Distribution"
                description="Applications grouped by benefit status code"
                data={analytics.benefit_status_distribution}
                labelKey="benefit_status"
                color="#d18b42"
              />
            </div>
          </>
        )
      )}
    </section>
  );
}

export default FilteredApplicationAnalytics;