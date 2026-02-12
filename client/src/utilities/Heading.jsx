import React from "react";
import './utilities.css';

function Heading(props){
    return(
       <h1 className="heading">{props.text}</h1>
    )
}   

export default Heading