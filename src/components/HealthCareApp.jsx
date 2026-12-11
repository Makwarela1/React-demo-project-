import react from 'react'; 
import bell from '../assets/images/bell.png';
import maginify from '../assets/images/magnifying-glass.png'
 export default function HealthCareNavBar() {
    return (
      <div className = "w-screen min-h-dvh bg-gray-100 pt-2"> 
      <div className = "flex justify-between  h-15  mx-2 ">
         <img src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRuc0v3BJwiQlp2qK70BfAxnl0cq2ygg_eIwM619EZQR0yq52LagBscuK7A&s=10" alt = "profile picture" className = "h-15 w-15 p-2 rounded-full"></img>
         <p className = "text-sm font-bold color-zinc-300 bg-white rounded-xl mt-2 h-8 flex items-center p-2">Abuja, Nigeria</p>
         <img src = {bell} alt = "bell icon" className = "h-8 w-8 mt-2 mr-2 rounded-full bg-white "></img>
      </div>
         <p className = "text-xl font-bold ml-5 mt-8"> Health solution <br></br> made simple  &#129489;</p> 
         <div className = "border h-15 mx-3 mt-2 mx-4 rounded bg-white flex" > 
            <img src = {maginify} alt = "magnifying glass" className = "h-6 w-6 mt-4"></img>
            <input type = "text" placeholder= "health packages"></input>
            <img src = "https://img.icons8.com/?size=100&id=XYLSWi4rljZe&format=png&color=000000" alt = "filter control" className = "h-10 w-20 rounded-xl mr-2 mt-2 bg-gray-100 px-2 py-2 border"></img>
         </div> 
         <h3 className = "mt-3 font-bold ml-5"> Upcoming Schedule </h3>    

      </div>
        
    );
   }