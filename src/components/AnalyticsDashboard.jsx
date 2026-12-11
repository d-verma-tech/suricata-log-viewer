
import { useMemo } from "react";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend,
  LineChart,
  Line,
} from "recharts";

import { normalizeTimestamp } from "../utils/formatTimestamp";

const SEVERITY_COLORS = {
  "Critical": "#dc2626",
  "High": "#ea580c",
  "Medium": "#eab308",
  "Low": "#16a34a",
  "Unknown": "#94a3b8",
  "Other": "#64748b",
};

function AnalyticsDashboard({ events = [] }) {
  // 1. Count events by event type
  const eventsByType = useMemo(() => {
    const counts = {};

    events.forEach(({ data }) => {
      const type = data.event_type || "Unknown";
      counts[type] = (counts[type] || 0) + 1;
    });

    return Object.entries(counts)
      .map(([type, count]) => ({
        type: type.toUpperCase(),
        count,
      }))
      .sort((a, b) => b.count - a.count);
  }, [events]);

  // 2. Count alert events by severity
  const severityData = useMemo(() => {
    const counts = {
      Critical: 0,
      High: 0,
      Medium: 0,
      Low: 0,
      Unknown: 0,
      Other: 0,
    };

    events.forEach(({ data }) => {
      if (data.event_type !== "alert") return;

      const severity = data.alert?.severity;

      if (severity === null || severity === undefined || severity === "") {
        counts.Unknown++;
        return;
      }

      switch (Number(severity)) {
        case 1:
          counts.Critical++;
          break;
        case 2:
          counts.High++;
          break;
        case 3:
          counts.Medium++;
          break;
        case 4:
          counts.Low++;
          break;
        default:
          counts.Other++;
      }
    });

    return Object.entries(counts)
      .filter(([, count]) => count > 0)
      .map(([severity, count]) => ({
        severity,
        count,
      }));
  }, [events]);

  // 3. Group events by minute for the timeline
  const timelineData = useMemo(() => {
    const counts = {};

    events.forEach(({ data }) => {
      const timestamp = normalizeTimestamp(data.timestamp);

      if (timestamp === null) return;

      const date = new Date(timestamp);

      // Group by UTC minute
      const minuteKey = date.toISOString().slice(0, 16);
      const label = date.toISOString().slice(11, 16);

      if (!counts[minuteKey]) {
        counts[minuteKey] = {
          minuteKey,
          time: label,
          count: 0,
        };
      }

      counts[minuteKey].count++;
    });

    return Object.values(counts).sort(
      (a, b) => a.minuteKey.localeCompare(b.minuteKey)
    );
  }, [events]);

  const hasEvents = events.length > 0;

  return (

    
    <section className="analytics-section">
      <div className="analytics-heading">
        <div>
          <h4>Security Analytics</h4>
          <p>Overview of events in the uploaded log file</p>
        </div>

        <span className="analytics-count">
          {events.length} parsed events
        </span>
      </div>

      {!hasEvents ? (
        <div className="analytics-empty">
          Upload a JSONL file to view security analytics.
        </div>
      ) : (
        <div className="analytics-grid">

          {/* Events by Type */}
          <div className="analytics-card">
            <div className="analytics-card-heading">
              <h5>Events by Type</h5>
              <span>Event distribution</span>
            </div>

            {eventsByType.length > 0 ? (
              <div className="chart-container">
                <BarChart
                  data={eventsByType}
                  responsive
                  style={{ width: "100%", height: "100%" }}
                  margin={{ top: 10, right: 10, left: -18, bottom: 5 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="type"
                    tick={{ fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    allowDecimals={false}
                    tick={{ fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip />
                  <Bar
                    dataKey="count"
                    name="Events"
                    fill="#3b82f6"
                    radius={[5, 5, 0, 0]}
                  />
                </BarChart>
              </div>
            ) : (
              <div className="chart-empty">No event data available.</div>
            )}
          </div>

          {/* Alert Severity */}
          <div className="analytics-card">
            <div className="analytics-card-heading">
              <h5>Alert Severity</h5>
              <span>Distribution of alert events</span>
            </div>

            {severityData.length > 0 ? (
              <div className="chart-container">
                <PieChart
    responsive
    style={{ width: "100%", height: "100%" }}
  >
                  <Pie
                    data={severityData}
                    dataKey="count"
                    nameKey="severity"
                    cx="50%"
                    cy="46%"
                    outerRadius={82}
                    innerRadius={45}
                    paddingAngle={3}
                    label={({ name, percent }) =>
                      `${name} ${(percent * 100).toFixed(0)}%`
                    }
                  >
                    {severityData.map((entry) => (
                      <Cell
                        key={entry.severity}
                        fill={SEVERITY_COLORS[entry.severity]}
                      />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend verticalAlign="bottom" height={30} />
                </PieChart>
              </div>
            ) : (
              <div className="chart-empty">
                No alert events available.
              </div>
            )}
          </div>

          {/* Event Timeline */}
          <div className="analytics-card analytics-timeline-card">
            <div className="analytics-card-heading">
              <h5>Event Timeline</h5>
              <span>Events grouped by minute (UTC)</span>
            </div>

            {timelineData.length > 0 ? (
              <div className="chart-container">
                <LineChart
                  data={timelineData}
                  responsive
                  style={{ width: "100%", height: "100%" }}
                  margin={{ top: 10, right: 20, left: -18, bottom: 5 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="time"
                    tick={{ fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    allowDecimals={false}
                    tick={{ fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="count"
                    name="Events"
                    stroke="#0d9488"
                    strokeWidth={2.5}
                    dot={{ r: 4 }}
                    activeDot={{ r: 6 }}
                  />
                </LineChart>
              </div>
            ) : (
              <div className="chart-empty">
                No valid timestamps available.
              </div>
            )}
          </div>

        </div>
      )}
    </section>
  );
}

export default AnalyticsDashboard;
