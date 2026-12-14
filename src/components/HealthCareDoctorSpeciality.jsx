import React from "react";
export default function HealthCareDoctorSpeciality() {
  return (
    <>
      <div className="flex justify-between mt-5">
        <p className="font-bold ml-2">
          Doctors speciality
        </p>

        <p className="bg-white text-zinc-500 mr-2 px-2 rounded-xl">
          See all
        </p>
      </div>

      <div className="mt-2 mx-3 grid grid-cols-4 gap-4 px-2 py-2 rounded-xl bg-white">

        <div>
          <img
            src="https://images-ext-1.discordapp.net/external/N5llUeHh9ajQO3anrEz9HwmEZgMpBQ16cM20xiD9Atw/%3Fsize%3D100%26id%3DX8JMh5lvzwAB%26format%3Dpng%26color%3D22C3E6/https/img.icons8.com?format=webp"
            alt="heart"
            className="bg-cyan-500/10 h-12 w-12 rounded-full ml-2 px-2 py-2"
          />

          <p className="ml-2 font-bold">
            Heart <br /> Doctor
          </p>
        </div>

        <div>
          <img
            src="https://images-ext-1.discordapp.net/external/nc-slJnApenWq0oH2bvToNXs8oDnctip5BA2Aq6VOb0/%3Fsize%3D100%26id%3Du0GyIuPxd5LX%26format%3Dpng%26color%3DFD7E14/https/img.icons8.com?format=webp"
            alt="brain"
            className="bg-orange-500/10 h-12 w-12 rounded-full ml-2 px-2 py-2"
          />

          <p className="ml-2 font-bold">
            Brain <br /> Doctor
          </p>
        </div>

        <div>
          <img
            src="https://images-ext-1.discordapp.net/external/lB8vaKY-0Erryn_nlCZGlcqsBLBQQmKMz3XWxm_5jw4/%3Fsize%3D100%26id%3DV6nNP8AGjjcH%26format%3Dpng%26color%3DC850F2/https/img.icons8.com?format=webp"
            alt="kidney"
            className="bg-purple-500/10 h-12 w-12 rounded-full ml-2 px-2 py-2"
          />

          <p className="ml-2 font-bold">
            Kidney <br /> Doctor
          </p>
        </div>

        <div>
          <img
            src="https://images-ext-1.discordapp.net/external/IwqwRBABgwRern7tPpnIP5Jqhy_Ay2O3AnvOEOqoVm0/%3Fsize%3D100%26id%3Do7dmrUuJjLt8%26format%3Dpng%26color%3D40C057/https/img.icons8.com?format=webp"
            alt="stomach"
            className="bg-green-500/10 h-12 w-12 rounded-full ml-2 px-2 py-2"
          />

          <p className="ml-2 font-bold">
            Stomach <br /> Doctor
          </p>
        </div>

      </div>
    </>
  );
}
