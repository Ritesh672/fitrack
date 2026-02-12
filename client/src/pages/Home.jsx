import React from "react";
import Header from "../components/Header";
import SideBar from "../components/SideBar";
import CalorieProgress from "../components/Cardcharts";
import SearchBar from "../components/SearchBar";
import './pages.css';
function Home() {
    return (
        <div className="home-container"> 
            <header className="home-header">
                <SideBar />
            </header>

            <main className="traker-content">
                <div className="traker-cards">
                    <CalorieProgress />
                    <CalorieProgress />
                    <CalorieProgress />
                    <CalorieProgress /> 
                </div>
            </main>
            <div className="search-bar">
                    <SearchBar />
                </div>
        </div>
    );
}

export default Home;