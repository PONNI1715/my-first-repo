import "./mttdMttrOverview.css";

interface Metric {
  title: string;
  value: number;
  unit: string;
  percent: number;
  trend: "up" | "down";
  description: string;
  color: "green" | "orange";
}

const metrics: Metric[] = [
  {
    title: "Discover",
    value: 2.4,
    unit: "Days",
    percent: 5,
    trend: "up",
    description: "Mean time to scan",
    color: "green",
  },
  {
    title: "Route",
    value: 1.2,
    unit: "Hours",
    percent: 8,
    trend: "down",
    description: "Mean time to assign",
    color: "orange",
  },
  {
    title: "Remediate",
    value: 3.1,
    unit: "Days",
    percent: 6,
    trend: "up",
    description: "Mean time to remediate",
    color: "green",
  },
];

const MttdMttrOverview = () => {
  return (
    <div className="mttd-card">
      {/* HEADER */}
      <div className="mttd-header">
        <h3>
          MTTD to MTTR Overview <span className="info">ⓘ</span>
        </h3>
        <button className="filter-btn">⏷</button>
      </div>

      {/* BODY */}
      <div className="mttd-body">
        {metrics.map((item, index) => (
          <MetricCard key={index} {...item} />
        ))}
      </div>
    </div>
  );
};

const MetricCard = ({
  title,
  value,
  unit,
  percent,
  trend,
  description,
  color,
}: Metric) => {
  return (
    <div className="metric-card">
      <h4>{title}</h4>

      <div className="metric-content">
        {/* Circular Progress */}
        <div className={`circle ${color}`}>
          <span>{Math.round(value * 30)}</span>
        </div>

        {/* Details */}
        <div className="metric-info">
          <div className="metric-value">
            <strong>{value}</strong> {unit}
            <span className={`percent ${trend}`}>
              {trend === "up" ? "+" : "-"}
              {percent}%
            </span>
          </div>

          <div className="metric-desc">
            ⏱ {description}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MttdMttrOverview;
