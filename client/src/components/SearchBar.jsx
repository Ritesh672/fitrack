import React, { useState } from 'react';
import { FiSend, FiPlus } from 'react-icons/fi'; 
import { IoMdSend } from "react-icons/io";
import './components.css'

function SearchBar() {
    const [input, setInput] = useState("");

    const handleSend = () => {
        if (input.trim()) {
            console.log("Searching for:", input);
            setInput(""); // Clear after sending
        }
    };

    return (
        <div className="search-container">
            <div className="search-wrapper">
                <button className="icon-btn"><FiPlus /></button>
                <input 
                    type="text" 
                    placeholder="Ask anything about your fitness..." 
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                />
                <div className="search-actions">
                    <button className="icon-btn"><IoMdSend /></button>  
                </div>
            </div>
        </div>
    );
}

export default SearchBar;