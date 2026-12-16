import React from "react"; 
export default function PaginationDots(){
    return (
    <>
    <div className = "flex justify-center gap-1 mt-3">
        <span className = "h-2 w-2 bg-gray-300 rounded-full"></span>
        <span className = "h-2 w-2 bg-blue-300 rounded-full"></span>
        <span className = "h-2 w-2 bg-gray-300 rounded-full"></span>
    </div>
    </>
    );
}