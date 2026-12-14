
import React from "react";
export default function UpcomingSchedule() {
  return (
    <>
      <h3 className="mt-3 font-bold ml-5">
        Upcoming Schedule
      </h3>

      <div className="h-30 bg-blue-500 rounded-xl mx-5 pt-2">
        <div className="flex">
          <img
            src="https://t4.ftcdn.net/jpg/06/19/49/17/360_F_619491753_rDK4qNKSnpF2XANgGM2TwcsDQXNNVutc.jpg"
            alt="schedule image"
            className="h-10 w-10 ml-2 rounded-full"
          />

          <p>
            <span className="font-bold text-white pl-2">
              Elizabeth Henry
            </span>
            <br />
            <span className="pl-2 text-white">
              Nixon care Hospital
            </span>
          </p>

          <div className="ml-20">
            <img
              src="https://images-ext-1.discordapp.net/external/A3eNdu-Ss9DpGGXmMil6o3pVtgVN0_GmjSDNraKUF7c/%3Fsize%3D100%26id%3D3Xg5d48HTeev%26format%3Dpng%26color%3D000000/https/img.icons8.com?format=webp"
              alt="phone image"
              className="bg-white h-10 w-10 rounded-full px-2 py-2"
            />
          </div>
        </div>

        <div className="mt-2 mx-2 flex justify-between text-white mt-10">
          <div className="flex">
            <img
              src="https://img.icons8.com/?size=100&id=7rJEY44TLTcQ&format=png&color=000000"
              alt="calendar"
              className="h-4 w-4"
            />

            <p className="text-sm pl-2">
              November 30:2026
            </p>
          </div>

          <div className="flex">
            <img
              src="https://img.icons8.com/?size=100&id=423&format=png&color=000000"
              alt="clock"
              className="h-4 w-4"
            />

            <p className="text-sm pl-2">
              10:00-13:00
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
