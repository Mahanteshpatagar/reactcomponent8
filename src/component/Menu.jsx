import React from 'react'
import '../App.css'
import Siderbar from './Siderbar'
import past from "../assets/images/past.png"
import info from "../assets/images/info.png"

function Menu() {
  return (
    <div className="menu">
        <div className="orderbox">
       <div className="orbox1"><h3>Summary order</h3></div>
       <div className="orbox2">
        <div className="box21"><h3>cheack your iteam sect your shopping for better</h3></div>
        <div className="box22"><h3>experince order iteam</h3></div>
       </div>
       
       <div className="orbox3">
        <div className="box31">
          <div className="box311"><img src={past} alt="" /></div>
          <div className="box312">
            <div className="box3121">
              
              <span>newbalance 23/44 mens</span><span>23-45-5-us</span></div>
            <div className="box3122"><span>skenkers middls gray</span></div>
            <div className="box3123"><span>45.5$ </span></div>
          </div>
         
        </div>
        <div className="box32"><div className="box311"><img src={past} alt="" /></div>
          <div className="box312">
            <div className="box3121"><span>newbalance 23/44 mens</span><span>23-45-5-us</span></div>
            <div className="box3122"><span>skenkers middls gray</span></div>
            <div className="box3123"><span>45.5$ </span></div>
          </div></div>
        <div className="box33"><div className="box311"><img src={past} alt="" /></div>
          <div className="box312">
            <div className="box3121"><span>newbalance 23/44 mens</span><span>23-45-5-us</span></div>
            <div className="box3122"><span>skenkers middls gray</span></div>
            <div className="box3123"><span>45.5$ </span></div>
          </div></div>
       </div>
       <div className="orbox4">
        <div className="box41"><span>Available shipping method</span></div>
        <div className="box42"><img src={info} alt="" /></div>
       </div>
       <div className="orbox5">
        <div className="box51"><img src={past} alt="" /></div>
        <div className="box52">
          <div className="box521"><span>Freedex delivery</span></div>
          <div className="box522">Delivery 2-3 days work</div>
        </div>
        <div className="box53"><span>free </span></div>
       </div>
       <div className="orbox6"><span>Aavaliblr internationl shipping</span></div>
       <div className="orbox7"><div className="box51"><img src={past} alt="" /></div>
        <div className="box52">
          <div className="box521">dhic delivery</div>
          <div className="box522">Delivery 1-2 days work</div>
        </div>
        <div className="box53"><span>$16.45 </span></div></div>





        </div>
        <Siderbar/>
     </div>
  )
}

export default Menu
