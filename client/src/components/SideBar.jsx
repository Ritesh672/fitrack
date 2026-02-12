import React from "react";
import './components.css';
import SubHeading from "../utilities/SubHeading";
import Paragraph from "../utilities/paragraph";
import { IoIosNotifications } from "react-icons/io";

const date = new Date();
const day = date.getDate();
const month = date.getMonth();
const year = date.getFullYear();
const dayName = date.getDay();

const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

function SideBar(){
    return (
        <div className="side-container">

            <div className="info-container">

                <SubHeading text="Good Morning Ritesh!" />
                <Paragraph text={dayNames[dayName] + ", " + monthNames[month] + " " + day } />  
            </div>


            <div className="profile-container">
                <div className="icon">
                    <IoIosNotifications size={25} />
                </div>
                <div className="info">
                    <h3 className="profile-name">Ritesh Yadav</h3>
                    <Paragraph text="Beginner" />
                </div>
                
                <div className="image">
                    <img className="profile-img" src="" alt="" />
                </div>
            
            </div>


          
        </div>

    
    )
}

export default SideBar;    