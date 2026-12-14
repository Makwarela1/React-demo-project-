import react from "react";
import bell from "../assets/images/bell.png";
import maginify from "../assets/images/magnifying-glass.png";
export default function HealthCareNavBar({ alt, description, image }) {
  return (
    <div className="w-screen min-h-dvh bg-gray-100 pt-2">
      <div className="flex justify-between  h-15  mx-2 ">
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRuc0v3BJwiQlp2qK70BfAxnl0cq2ygg_eIwM619EZQR0yq52LagBscuK7A&s=10"
          alt="profile picture"
          className="h-15 w-15 p-2 rounded-full"
        ></img>
        <p className="text-sm font-bold color-zinc-300 bg-white rounded-xl mt-2 h-8 flex items-center p-2">
          Abuja, Nigeria
        </p>
        <img
          src={bell}
          alt="bell icon"
          className="h-8 w-8 mt-2 mr-2 rounded-full bg-white "
        ></img>
      </div>

      <p className="text-xl font-bold ml-5 mt-8">
        {" "}
        Health solution <br></br> made simple &#129489;
      </p>
      <div className=" h-15 mx-3 mt-2 mx-4 rounded bg-white flex">
        <img
          src={maginify}
          alt="magnifying glass"
          className="h-6 w-6 mt-4"
        ></img>
        <input type="text" placeholder="health packages"></input>
        <img
          src="https://img.icons8.com/?size=100&id=XYLSWi4rljZe&format=png&color=000000"
          alt="filter control"
          className="h-10 w-20 rounded-xl mr-2 mt-2 bg-gray-100 px-2 py-2 border"
        ></img>
        
      </div>
      <h3 className="mt-3 font-bold ml-5"> Upcoming Schedule </h3>

      <div className="h-30 bg-blue-500 rounded-xl mx-5 pt-2 ">
        <div className="flex">
          <img
            src="https://t4.ftcdn.net/jpg/06/19/49/17/360_F_619491753_rDK4qNKSnpF2XANgGM2TwcsDQXNNVutc.jpg"
            alt="schedule image"
            className="h-10 w-10 ml-2 rounded-full"
          ></img>
          <p>
            <span className="font-bold text-white pl-2">Elizabeth Henry</span>
            <br></br>
            <span className="pl-2 text-white font-sm">Nixon care Hospital</span>
          </p>
          <div className="ml-20">
            <img
              src="https://images-ext-1.discordapp.net/external/A3eNdu-Ss9DpGGXmMil6o3pVtgVN0_GmjSDNraKUF7c/%3Fsize%3D100%26id%3D3Xg5d48HTeev%26format%3Dpng%26color%3D000000/https/img.icons8.com?format=webp"
              alt="phone image"
              className="bg-white h-10 w-10 rounded-full px-2 py-2"
            ></img>
          </div>
        </div>

        <div className="mt-2 mx-2 flex justify-between text-white mt-10">
          <div className="flex">
            <img
              src="https://img.icons8.com/?size=100&id=7rJEY44TLTcQ&format=png&color=000000"
              alt="calender"
              className="h-4 w-4"
            ></img>
            <p className="text-sm pl-2"> November 30:2026</p>
          </div>
          <div className="flex">
            <img
              src="https://img.icons8.com/?size=100&id=423&format=png&color=000000"
              alt="clock"
              className="h-4 w-4 "
            ></img>
            <p className="text-sm pl-2"> 10:00-13:00</p>
          </div>
        </div>
      </div>

      <div className="flex justify-between mt-5">
        <p className=" font-bold ml-2">Doctors speciality</p>
        <p className="bg-white text-zinc-500 mr-2 px-2 rounded-xl"> See all </p>
      </div>

      <div className=" mt-2 mx-3 grid grid-cols-4 gap-4 px-2 py-2 rounded-xl bg-white ">
        <div>
          <img
            src="https://images-ext-1.discordapp.net/external/N5llUeHh9ajQO3anrEz9HwmEZgMpBQ16cM20xiD9Atw/%3Fsize%3D100%26id%3DX8JMh5lvzwAB%26format%3Dpng%26color%3D22C3E6/https/img.icons8.com?format=webp"
            alt="heart"
            className="bg-cyan-500/10 h-12 w-12 rounded-full ml-2 px-2 py-2"
          ></img>
          <p className="ml-2 font-bold">
            <span> Heart </span>
            <br></br>
            <span> Doctor</span>
          </p>
        </div>

        <div>
          <img
            src="https://images-ext-1.discordapp.net/external/nc-slJnApenWq0oH2bvToNXs8oDnctip5BA2Aq6VOb0/%3Fsize%3D100%26id%3Du0GyIuPxd5LX%26format%3Dpng%26color%3DFD7E14/https/img.icons8.com?format=webp"
            alt="heart"
            className="bg-orange-500/10 h-12 w-12 rounded-full ml-2 px-2 py-2"
          ></img>
          <p className="ml-2 font-bold">
            <span> Brain </span>
            <br></br>
            <span> Doctor</span>
          </p>
        </div>

        <div>
          <img
            src="https://images-ext-1.discordapp.net/external/lB8vaKY-0Erryn_nlCZGlcqsBLBQQmKMz3XWxm_5jw4/%3Fsize%3D100%26id%3DV6nNP8AGjjcH%26format%3Dpng%26color%3DC850F2/https/img.icons8.com?format=webp"
            alt="heart"
            className="bg-purple-500/10 h-12 w-12 rounded-full ml-2 px-2 py-2"
          ></img>
          <p className="ml-2 font-bold">
            <span> Kidney </span>
            <br></br>
            <span> Doctor</span>
          </p>
        </div>

        <div>
          <img
            src="https://images-ext-1.discordapp.net/external/IwqwRBABgwRern7tPpnIP5Jqhy_Ay2O3AnvOEOqoVm0/%3Fsize%3D100%26id%3Do7dmrUuJjLt8%26format%3Dpng%26color%3D40C057/https/img.icons8.com?format=webp"
            alt="heart"
            className="bg-green-500/10 h-12 w-12 rounded-full ml-2 px-2 py-2"
          ></img>
          <p className="ml-2 font-bold">
            <span> Stomach </span>
            <br></br>
            <span> Doctor</span>
          </p>
        </div>
      </div>
    </div>
  );
}
