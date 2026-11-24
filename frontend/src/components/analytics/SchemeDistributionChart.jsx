import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function SchemeDistributionChart({ data }) {
  return (
    <div className="analytics-card">
      <div className="analytics-card-header">
        <h3>Scheme-wise Application Distribution</h3>
        <p>Applications registered under each welfare scheme</p>
      </div>

      <ResponsiveContainer width="100%" height={350}>
        <BarChart
          data={data}
          layout="vertical"
          margin={{ top: 10, right: 30, left: 20, bottom: 10 }}
        >
          <CartesianGrid
            strokeDasharray="3 3"
            horizontal={false}
          />

          <XAxis type="number" />

          <YAxis
            type="category"
            dataKey="scheme_name"
            width={250}
            tick={{ fontSize: 11 }}
          />

          <Tooltip
  formatter={(value) => [
    Number(value).toLocaleString("en-IN"),
    "Total Applications",
  ]}
/>

          <Bar
            dataKey="total_applications"
            name="Applications"
            fill="#7046a5"
            radius={[0, 6, 6, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default SchemeDistributionChart;