import React from "react";
import maginify from "../../assets/images/magnifying-glass.png";

export default function HealthCareSearchBar() {
  return (
    <div className="h-15 mt-2 rounded-xl bg-white flex">
      <img
        src={maginify}
        alt="magnifying glass"
        className="h-6 w-6 mt-4"
      />

      <input
        type="text"
        placeholder="health packages"
      />

      <img
        src="https://img.icons8.com/?size=100&id=XYLSWi4rljZe&format=png&color=000000"
        alt="filter control"
        className="h-10 w-20 rounded-xl mr-2 mt-2 bg-gray-100 px-2 py-2 border"
      />
    </div>
  );
}
