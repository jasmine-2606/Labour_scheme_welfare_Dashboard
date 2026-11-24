import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function ApplicationTrendsChart({ data }) {
  const chartData = data.map((item) => {
    const date = new Date(
      item.applied_date__year,
      item.applied_date__month - 1,
      1
    );

    return {
      ...item,
      month_label: date.toLocaleDateString("en-IN", {
        month: "short",
        year: "numeric",
      }),
    };
  });

  return (
    <div className="analytics-card">
      <div className="analytics-card-header">
        <h3>Monthly Application Trends</h3>
        <p>Monthly applications based on application date</p>
      </div>

      <ResponsiveContainer width="100%" height={420}>
        <LineChart
          data={chartData}
          margin={{ top: 15, right: 25, left: 10, bottom: 15 }}
        >
          <CartesianGrid
            strokeDasharray="3 3"
            vertical={false}
          />

          <XAxis
            dataKey="month_label"
            interval={5}
            tick={{ fontSize: 10 }}
            angle={-25}
            textAnchor="end"
            height={65}
          />

          <YAxis />

          <Tooltip
            labelFormatter={(label) => `Month: ${label}`}
            formatter={(value) => [
              Number(value).toLocaleString("en-IN"),
              "Total Applications",
            ]}
          />

          <Line
            type="monotone"
            dataKey="total_applications"
            name="Applications"
            stroke="#7046a5"
            strokeWidth={3}
            dot={false}
            activeDot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default ApplicationTrendsChart;
