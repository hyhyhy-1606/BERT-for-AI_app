import React from "react";
import { Link } from "react-router-dom";
import "../App.css";

const RightSection = () => {
  return (
    <div className="right-section-container">
      <div className="right-section-card">
        <h2 className="right-section-title" style={{ cursor: "pointer" }}>Kết quả</h2>
        <p className="right-section-paragraph">
          Bấm nút dưới đây để đến trang lưu kết quả
        </p>
        <Link to="/result">
          <button className="right-section-button">Xem kết quả</button>
        </Link>
      </div>

      <div className="right-section-card">
        <h2 className="right-section-title">Phân tích</h2>
        <p className="right-section-paragraph">
          Phân tích, biểu đồ xem ở đây
        </p>
        <Link to="/chart">
          <button className="right-section-button">Xem báo cáo</button>
        </Link>
      </div>
    </div>
  );
};

export default RightSection;
