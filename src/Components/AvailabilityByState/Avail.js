import React, { useMemo } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

import "./Avail.css";

const Avail = ({ data ,title }) => {
  const chartData = useMemo(() => {
    const grouped = data.reduce((acc, curr) => {
      const state = curr.state;
      const availability = parseFloat(curr.availability_in_mt_) || 0;

      if (!acc[state]) {
        acc[state] = { state, totalAvailability: 0 };
      }

      acc[state].totalAvailability += availability;
      return acc;
    }, {});

    return Object.values(grouped).sort(
      (a, b) => b.totalAvailability - a.totalAvailability
    );
  }, [data]);

  return (
    <div style={{ width: "100%", height: 500, padding: "20px" }} className="bar-chart">
      <h2 style={{ textAlign: "center", marginBottom: "10px" }}>
        {title}
      </h2>

      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={chartData}
          margin={{ top: 20, right: 30, left: 20, bottom: 80 }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis
            dataKey="state"
            angle={-45}
            textAnchor="end"
            interval={0}
            height={120}
          />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar
            dataKey={"totalAvailability"}
            fill="#82ca9d"
            name="Total Availability (MT)"
            barSize={35}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default Avail;
