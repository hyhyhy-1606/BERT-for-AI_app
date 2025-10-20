import React, { useState } from "react";
import axios from "axios";
import "../App.css";

const LeftSection = () => {
  const [text, setText] = useState("");
  const [result, setResult] = useState("");

  const handlePredict = async () => {
    if (text.trim() === "") {
      setResult("Vui lòng nhập nội dung trước!");
      return;
    }

    try {
      const response = await axios.post("http://127.0.0.1:8000/predict", {
        text: text,
      });

      const { sentiment, probability } = response.data;
      setResult(`Cảm xúc: ${sentiment} (Xác suất: ${probability.toFixed(2)}%)`);
      //console.log(response.status);
      //console.log(response.header);
      
    } catch (err) {
      console.error(err);
      setResult("Không thể kết nối tới API!");
    }
  };

  return (
    <div className="left-section-container">
      <h2 className="left-section-title">Dự đoán cảm xúc của khán giả</h2>
      <input
        type="text"
        placeholder="Nhập nội dung..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && handlePredict()}
        className="left-section-input"
      />      

      <button className="left-section-button" onClick={handlePredict} style={{ cursor: "pointer" }}>
        Dự đoán
      </button>

      {result && <p className="left-section-paragraph">{result}</p>}

      
      
    </div>
  );
};

export default LeftSection;
