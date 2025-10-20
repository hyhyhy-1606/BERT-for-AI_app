import React from "react";
import Visual from "./Chart_con/Visual";
import Predict from "./Chart_con/Predict";
import "./Chart_con/Chart.css";

const ChartPage = () => {
  return (
    <div className="visual-wrapper">
      <Visual />
      <Predict />
    </div>
  );
};

export default ChartPage;
