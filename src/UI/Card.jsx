import React from "react";
export default function Card({image, title, description, buttonText, alt, onbtnclick}) {
    return (
        <div className = "bg-gray-100 shadow-lg border p-6 mt-5 ml-15 rounded-lg ">
           
            <img className = "w-80 h-70 object-cover w-80 ml-5 rounded-lg" src={image} alt = {alt}></img>
            <p className = "font-bold text-3xl pt-5 rounded-lg">{title}</p>
            <p className = "font-normal text-sm">{description}</p><br></br>
            <button onClick={onbtnclick} className = "bg-green-500 text-sm rounded-full  h-10 w-90 ml-5 text-white"> {buttonText}</button>
        </div>

    )};

