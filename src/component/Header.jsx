import React from 'react'
import '../App.css'
import check from "../assets/images/checkmark.png";

function Header() {
  return (
   <div className="header">
     <div className="h1">
      <div className="h11"><h3>Warup</h3></div>
      <div className="h12">
        <div className="h121"></div>
      </div>
      <div className="h13"><h3>Overview</h3></div>
     </div>
     <div className="h2">
      <img src={check} alt="" />
      <span>hhhh</span>
      <span>........</span>
      <button>2</button>
      <span>paymentdetails</span>
      <span>........</span>
      <button>7</button>
      <span>paymenymt</span>
     </div>

    
   </div>
  )
}

export default Header
