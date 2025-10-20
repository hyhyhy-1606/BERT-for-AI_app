import React, { useEffect, useState, useMemo } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "../App.css";

const Result = () => {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/result")
      .then((res) => setResults(res.data.results))
      .catch(() => setError("Không thể tải dữ liệu từ server. Vui lòng kiểm tra lại kết nối."))
      .finally(() => setLoading(false));
  }, []);

  // nhớ kết qua, ko cần render lại 
  const renderedResults = useMemo(() => {
    return results.length > 0 ? (
      results.map((item) => (
        <div key={item._id} className="result-item">
          <p><strong>ID:</strong> {item._id}</p>
          <p><strong>Input:</strong> {item.text}</p>
          <p><strong>Output:</strong> {item.sentiment}</p>
          <p><strong>Xác suất:</strong> {(item.probability).toFixed(2)}%</p>
        </div>
      ))
    ) : (
      <p>Chưa có dữ liệu nào được lưu.</p>
    );
  }, [results]); // chỉ tính lại khi results thay đổi

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Đang tải dữ liệu, vui lòng chờ...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <p className="error-message">
          {error}
          <Link to="/">
            <button className="back-button">⬅ Trở về</button>
          </Link>
        </p>
      </div>
    );
  }

  return (
    <div className="result-page">
      <h1>Kết quả dự đoán</h1>
      <p>Trang này sẽ hiển thị danh sách kết quả đã lưu.</p>

      <div className="results-list">
        {renderedResults}
      </div>

      <Link to="/">
        <button className="back-button">⬅ Trở về</button>
      </Link>
    </div>
  );
};

export default Result;
