import React from "react";
export default function BottomSection() {
    return (
        <div className="border flex h-fill justify-center ">
            <div className="border mt-20 w-150  ">
                <h1 className="font-bold text-5xl pt-5"> <span className="underline decoration-green-400 decoration-8 underline-offset-20 "> We </span> are FNC </h1><br></br><br></br>
                Quisquam, quod. Lorem ipsum dolor sit amet consectetur
                adipisicing elit. Quisquam, quod. lorem ipsum dolor sit amet consectetur
                adipisicing elit. Quisquam, quod. Lorem ipsum dolor sit amet consectetur adipisicing elit. Corrupti culpa expedita magnam.  assumenda alias iste sequi ad.<br></br><br></br>
                <div className=" bg-green-400 text-sm rounded-full uppercase px-10 py-3 :hover cursor-pointer w-40 text-white">
                    read more
                </div>
            </div>
            <div className=" border mt-20  w-150">
                <img src="https://images.pexels.com/photos/1367274/pexels-photo-1367274.jpeg?cs=srgb&dl=pexels-rebrand-cities-581004-1367274.jpg&fm=jpg" alt="meeting"></img>
            </div>
        </div>
    );
}