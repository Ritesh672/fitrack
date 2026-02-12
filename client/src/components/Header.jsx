import React from 'react';
import dumbbell from '../assets/dumbbell.png';
import './components.css';
import Heading from '../utilities/Heading';
import List from '../utilities/List';
import { MdDashboard } from "react-icons/md";
import { FaHistory } from "react-icons/fa";
import { ImSpoonKnife } from "react-icons/im";
import { FaRunning } from "react-icons/fa";

function Header() {
    return (
        <header className='header'>

            <div className='header-container'>

                <div className='heading-logo'>
                <img className='logo' src={dumbbell} alt="dumbell icon" />
                <Heading text="FITRACK" />
                </div>
                
                <div className='navbar-container'>

                 <nav className='navbar'>
                    <ul>
                        <List className="list-item" text="Dashboard" icon={MdDashboard} />
                        <List className="list-item" text="Activity " icon={FaHistory} />
                        <List className="list-item" text="Meal plan" icon={ImSpoonKnife} />
                        <List className="list-item" text="Workouts" icon={FaRunning}   />
                        
                    </ul>
                </nav>

                </div>
               
            </div>
        
        </header>
    );
}

export default Header;
