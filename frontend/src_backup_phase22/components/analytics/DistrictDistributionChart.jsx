import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function DistrictDistributionChart({ data }) {
  const chartData = data.map((item) => ({
    ...item,
    district_name: `District Code ${item.distcode}`,
  }));

  return (
    <div className="analytics-card">
      <div className="analytics-card-header">
        <h3>District-wise Application Distribution</h3>
        <p>Applications grouped by district code</p>
      </div>

      <ResponsiveContainer width="100%" height={400}>
        <BarChart
          data={chartData}
          layout="vertical"
          margin={{ top: 10, right: 25, left: 20, bottom: 10 }}
        >
          <CartesianGrid
            strokeDasharray="3 3"
            horizontal={false}
          />

          <XAxis type="number" />

          <YAxis
            type="category"
            dataKey="district_name"
            width={130}
            tick={{ fontSize: 12 }}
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
            fill="#269b91"
            radius={[0, 6, 6, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default DistrictDistributionChart;