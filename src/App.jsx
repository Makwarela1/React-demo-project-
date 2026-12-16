import "./App.css";
import Hero from "./components/Hero";
import BottomSection from "./components/BottomSection";

import Navbar from "./components/Navbar";
import Card from "./UI/Card";
import Toggle from "./components/Toggle";
import Transactions from "./UI/Transactions";
import HealthCareApp from "./components/HealthCareApp"; 
import NavBar from "./components/HealthCareApp/NavBar";
import SearchBar from "./components/HealthCareApp/SearchBar";
import DoctorSpeciality from "./components/HealthCareApp/DoctorSpeciality";
import UpcomingSchedule from "./components/HealthCareApp/UpcomingSchedule";
import PaginationDots from "./components/HealthCareApp/PaginationDots";
import DoctorRate from "./components/HealthCareApp/DoctorRate";

function App() {
  return (
    <section >         
       {/* 
       <div>
       <Navbar />
        <Hero />
        <BottomSection />
        <div className = "flex"> 
          <Card image={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSep55MKpJe53NsNodG7d6FZjzCmQLjH6Y1Z6Ev0DWzNaneL1FW1CUKpeE&s=10"} alt= "Image" title = "Porche" description = "Lorem ipsum dolor sit amet, consectetur adipiscing elit." buttonText = "Learn More" onbtnclick={()=> alert("Learn More")} />
          <Card image={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ-SkOkBPUHy9tNLoFgp19Ckax6TFKHFwTN27K3JEtlfhap9bDe9PQ_ME8p&s=10"} alt= "Image" title = "BMW" description = "Lorem ipsum dolor sit amet, consectetur adipiscing elit." buttonText = "Learn More" onbtnclick={()=> alert("Learn More")} />
          <Card image={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcReYOnNfxyDI5pJMTgpWc_NfLjgFmWu-yGl-G7oScg-dvhrAC-_0PFDX34&s=10"} alt= "Image" title = "Mercedes" description = "Lorem ipsum dolor sit amet, consectetur adipiscing elit." buttonText = "Learn More" onbtnclick={()=> alert("Learn More")} />    
        </div> 
        </div>
        */}
        {/* <Toggle/> */}
        
        <div className = "w-screen min-h-dvh bg-gray-100 pt-2">
          <div className = "px-5">
            <NavBar/> 
            <p className = "text-xl font-bold mt-8">
              Health solution <br/> made simple &#129489;
            </p>
            <SearchBar/>
            <UpcomingSchedule/>
            <DoctorSpeciality/>
            <PaginationDots/>
            <DoctorRate/>
          </div>

        </div>
    </section>
  );
}

export default App;
