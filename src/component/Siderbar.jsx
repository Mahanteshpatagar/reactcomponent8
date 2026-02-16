import React from 'react'
import '../App.css'
import check from "../assets/images/checkmark.png";
import usa from "../assets/images/usa.png";
import user from "../assets/images/user.png";
import card from "../assets/images/credit-card.png";
import info from "../assets/images/info.png"




function Siderbar() {
  return (
   <div className="sidebar">
    <div className="si1"><h4>Patmentn Details</h4></div>
    <div className="si2"><span>complete your purchase iteam by providing your</span></div>
    <div className="si3"><span>payment detalils order</span></div>
    <div className="si4"><label>Email Address</label></div>
    <div className="si5">
      <div className="serachbox">
        <input type="text" placeholder='@ barriyvllendito@gmail.com' />
        <img src={check} alt="" />
        </div>
      </div>
      
    <div className="si6">Card Details</div>
    <div className="si7">
      <div className="serachbox2">
       <img src={card} alt="" />
         <input type="text" placeholder='' />
          <span>card</span>
         <span1>MM/YY</span1>
         <div className="line"></div>
         <span2>cvc</span2> 
        </div></div> 
    <div className="si8"><span>Card Holder</span></div>
    <div className="si9">
      <div className="inputbox">
        <input type="text" placeholder=''/>
        <img src={user} alt="" />
        <span>Barily Vallend</span>
      </div>
    </div>
    <div className="si10"><span>Billing Address</span></div>
    <div className="si11">
      <div className="si111">
        <div className="si1111">
          <img src={usa} alt="" />
          <div className="line2"></div>
          <span>7851 Garfileld Ave,Hunting Beach</span>
          
        </div>
        <div className="si1112"><img src={check} alt="" /></div>
      </div>
      <div className="si112">
        <div className="si1121"><span>California(CA)</span></div>
        <div className="si1122">
          <span>9264568</span>
        </div>
      </div>
    </div>
    <div className="si12"><span>Subtotal</span>
    <img src={info} alt="" />
    <span>$397.00</span></div>
    <div className="si13"><span>vat(20%)</span><span>$2.77</span></div>
    <div className="si14"><span>Total</span><span>$56.77</span></div>
    <div className="si15">
      <button>pay $ 347475</button>
    </div>
   </div>
  )
}

export default Siderbar
