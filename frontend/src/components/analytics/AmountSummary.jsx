import {
  Database,
  Calculator,
  TrendingUp,
  ArrowDown,
  ArrowUp,
} from "lucide-react";

function AmountSummary({ data }) {
  if (!data) return null;

  const formatValue = (value) =>
    Number(value || 0).toLocaleString("en-IN", {
      maximumFractionDigits: 2,
    });

  const summaryCards = [
    {
      title: "Records with Amount",
      value: data.records_with_amount,
      icon: Database,
      color: "purple",
    },
    {
      title: "Total Recorded Amount",
      value: data.total_recorded_amount,
      icon: TrendingUp,
      color: "blue",
    },
    {
      title: "Average Recorded Amount",
      value: data.average_recorded_amount,
      icon: Calculator,
      color: "orange",
    },
    {
      title: "Minimum Recorded Amount",
      value: data.minimum_recorded_amount,
      icon: ArrowDown,
      color: "teal",
    },
    {
      title: "Maximum Recorded Amount",
      value: data.maximum_recorded_amount,
      icon: ArrowUp,
      color: "green",
    },
  ];

  return (
    <div className="kpi-grid">
      {summaryCards.map((item) => {
        const Icon = item.icon;

        return (
          <div className="kpi-card" key={item.title}>
            <div className="kpi-card-content">
              <div>
                <p className="kpi-title">{item.title}</p>

                <h2 className="kpi-value">
                  {formatValue(item.value)}
                </h2>

                <span className="kpi-description">
                  Based on available records
                </span>
              </div>

              <div className={`kpi-icon ${item.color}`}>
                <Icon size={24} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default AmountSummary;