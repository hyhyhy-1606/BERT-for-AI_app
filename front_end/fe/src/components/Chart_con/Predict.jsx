import React from 'react'
import { Link } from 'react-router-dom'
import './Chart.css'

const Predict = () => {
  return (
    <div className="right-visual-container">
      <Link to={"/"}>
        <button>⬅ Trở về</button>
      </Link>      
    </div>
  )
}

export default Predict