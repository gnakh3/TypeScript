import React, { useRef, useEffect } from "react";

const Cardinfo = () => {
  const nameRef = useRef<HTMLInputElement | null>(null);
  const numberRef = useRef<HTMLInputElement | null>(null);
  const mmRef = useRef<HTMLInputElement | null>(null);
  const yyRef = useRef<HTMLInputElement | null>(null);
  const cvcRef = useRef<HTMLInputElement | null>(null);

    const regex = {
    name: /^[a-zA-Z\s]{2,30}$/,          
    number: /^(\d{4} ?){3}\d{4}$/,      
    mm: /^(0[1-9]|1[0-2])$/,              
    yy: /^(2[5-9]|[3-9]\d)$/,             
    cvc: /^\d{3}$/,                       
  };

  const handleSave = () => {
    const data = {
      name: nameRef.current?.value || "",
      number: numberRef.current?.value || "",
      mm: mmRef.current?.value || "",
      yy: yyRef.current?.value || "",
      cvc: cvcRef.current?.value || "",
    };

    if (!regex.name.test(data.name)) return alert("Invalid name!");
    if (!regex.number.test(data.number)) return alert("Card number must be 16 digits (spaces allowed)!");
    if (!regex.mm.test(data.mm)) return alert("Invalid month!");
    if (!regex.yy.test(data.yy)) return alert("Year must be 25 or higher!");
    if (!regex.cvc.test(data.cvc)) return alert("CVC must be 3 digits!");

    localStorage.setItem("cardData", JSON.stringify(data));
    alert("Card saved successfully!");
    console.log("Card data saved:", data);

    if (nameRef.current) nameRef.current.value = "";
    if (numberRef.current) numberRef.current.value = "";
    if (mmRef.current) mmRef.current.value = "";
    if (yyRef.current) yyRef.current.value = "";
    if (cvcRef.current) cvcRef.current.value = "";
  };

  return (
    <div className="Card">
      <h2>Card Form</h2>
      <p>CARDHOLDER NAME</p>
      <input type="text" ref={nameRef} placeholder="Cardholder Name" />
      <p>CARD NUMBER</p>
      <input type="text" ref={numberRef} placeholder="Card Number" />
      <p>CARD MONTH EXPIRATION</p>
      <input type="text" ref={mmRef} placeholder="MM" />
      <p>CARD YEAR EXPIRATION</p>
      <input type="text" ref={yyRef} placeholder="YY" />
      <p>CARD CVC</p>
      <input type="text" ref={cvcRef} placeholder="CVC" />
      <button onClick={handleSave}>Save Card</button>
    </div>
  );
};

export default Cardinfo;
