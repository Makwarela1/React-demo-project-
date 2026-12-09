import React from "react";
export default function BottomSection() {
  return (
    <div className = "border flex justify-between "> 
        <div className = "border mt-5 mb-5 w-200 h-40">
            <h1 className = "font-bold"> We are FNC </h1><br></br>
            Quisquam, quod. Lorem ipsum dolor sit amet consectetur<br></br>
            adipisicing elit. Quisquam, quod.
        </div>
        <div className = " border mt-5 mb-5  w-100 h-40"> 
            <img src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS7dVvos72W6uHBYUyaZKrd06MUM7yPj8skLHskiVIpOB9jm2v4PRgNsbAc&s=10l" alt = "meeting"></img>
        </div>
    </div>
    );
    }