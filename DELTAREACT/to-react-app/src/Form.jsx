import {useState} from "react";


export default function Form() {
    let [fulName, setFullName]= useState("");
    
    let handleNameChange =(event) => {
        setFullName(event.target.value);
    };


    return(
        <form>
            <label htmlFor="fullname">Full Name</label>
            <input placeholder="enter full name"
            type="text"
            value={fulName}
            onChange={handleNameChange}
            />
            <button>Submit</button>
        </form>
    );
}