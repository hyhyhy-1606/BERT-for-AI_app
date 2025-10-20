import React, { useEffect, useState, useMemo } from "react";
import axios from "axios";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
} from "recharts";
import "./Chart.css";

const Visual = () => {
  
  const [data, setData] = useState([]); 
  const [loading, setLoading] = useState(true); 
  const [error, setError] = useState(null); 

  
  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/result")
      .then((res) => setData(res.data.results))
      .catch((err) => {
        console.error("Lỗi khi lấy dữ liệu:", err);
        setError("Không thể tải dữ liệu từ server. Vui lòng kiểm tra kết nối.");
      })
      .finally(() => setLoading(false));
  }, []);

  
  const chartData = useMemo(() => {
    if (data.length === 0) return [];

    
    const counts = data.reduce(
      (acc, item) => {
        if (item.sentiment === "positive") acc.positive += 1;
        else if (item.sentiment === "negative") acc.negative += 1;
        return acc;
      },
      { positive: 0, negative: 0 }
    );

    
    return ([
      { name: "Tích cực", value: counts.positive },
      { name: "Tiêu cực", value: counts.negative },
    ]);
  }, [data]);


  if (loading) {
    return (
      <div className="left-visual-container">
        <div className="chart-spinner"></div>
        <p>Đang tải dữ liệu, vui lòng chờ...</p>
      </div>
    );
  }

  // === Hiển thị lỗi ===
  if (error) {
    return (
      <div className="left-visual-container">
        <p>{error}</p>
      </div>
    );
  }

  // === Render chart ===
  return (
    <div className="left-visual-container">
      <h2 className="left-visual-title">Biểu đồ phân tích cảm xúc</h2>
      <p className="left-visual-description">
        Biểu đồ cột thể hiện số lượng cảm xúc tích cực và tiêu cực.
      </p>

      {chartData.length > 0 ? (
        <ResponsiveContainer width="100%" height='100%'>
          <BarChart data={chartData} margin={{ top: 20, right: 30, left: 0, bottom: 10 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis allowDecimals={false} />
            <Tooltip />
            <Legend />
            <Bar dataKey="value" barSize={50}>
              {chartData.map((entry, index) => (
                <Cell
                  key={index}
                  fill={
                    entry.name === "Tích cực"
                      ? "url(#positiveGradient)"
                      : "url(#negativeGradient)"
                  }
                />
              ))}
            </Bar>

            {/* Gradient cho cột */}
            <defs>
              <linearGradient id="positiveGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#7c3aed" stopOpacity={1} />
                <stop offset="100%" stopColor="#c084fc" stopOpacity={1} />
              </linearGradient>
              <linearGradient id="negativeGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#ef4444" stopOpacity={1} />
                <stop offset="100%" stopColor="#fca5a5" stopOpacity={1} />
              </linearGradient>
            </defs>
          </BarChart>
        </ResponsiveContainer>
      ) : (
        <p>Không có dữ liệu để hiển thị</p>
      )}
    </div>
  );
};

export default Visual;
