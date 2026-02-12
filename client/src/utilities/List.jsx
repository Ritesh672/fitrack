import React from "react";
import './utilities.css';


function List(props){

    const Icon = props.icon;
    return (
        <li className="list">{Icon && <Icon />}{props.text}</li>
    )
}

export default List;