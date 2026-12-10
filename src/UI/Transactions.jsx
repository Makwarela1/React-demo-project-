import React from "react";
import Toggle from "../components/Toggle";
export default function Transactions({icon,imgText,heading,subicon,text,price,alt}) {
    return (
        <div className = "bg-indigo-100 opacity-50 border-2 mx-2 rounded">
            <img src={icon} alt ={imgText} className = "w-10 h-10 mt-5"></img>
            <div className = "flex justify-between">
            <p className = "font-bold text-lg mt-5">{heading}</p>
            <img src={subicon} alt ={alt} className = "w-3 h-3 mt-5"></img>
            </div>
            <p className = "font-normal text-sm">{text}</p>
            <p className = "font-bold text-md">{price}</p>
        </div>
    );
}