import { useState } from "react";

export default function Formdata() {
    let [formdata,setformdata] =useState({Username:"Madhav",pass:"123@"})
    let handel =(event)=>{
        setformdata((data)=>{
            return{...data,[event.target.name]:event.target.value}
        })
    }
    let def=(event)=>{
        event.preventDefault()
        setformdata({Username:"",pass:""})
    }
    return<>
        <form onSubmit={def}>
            <label htmlFor="Username">Username</label>
            <input id = "user" placeholder="Username" name="Username" value={formdata.Username} onChange={handel}></input>
            
            <input id="mern" type="radio" value="MERN Stack" name="tech" checked ={formdata.tech === "MERN Stack"} onChange={handel}></input>
            <label htmlFor="mern">MERN Stack</label>
            <input id="mean" type="radio" value="Data analytics" name="tech" checked ={formdata.tech === "Data analytics"} onChange={handel}></input>
            <label htmlFor="mean">Data analytics</label>
            <input id="aiml" type="radio" value="AI/ML" name="tech" checked ={formdata.tech === "AI/ML"} onChange={handel}></input>
            <label htmlFor="aiml">AI/ML</label>
            <br></br>
            <button type="submit">Submit</button>
            </form>
    </>

}   