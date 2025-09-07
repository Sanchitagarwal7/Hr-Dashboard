import { React, useContext, useEffect } from "react";
import { EmpContext } from "../src/App";
import { useNavigate } from "react-router";
import { Stars } from "./Stars";

const Card = (props) => {

    const { set_detail, update_arr } = useContext(EmpContext);
    const navigate = useNavigate();

     const setEmpDetail = ()=>{
        set_detail({
            name: props.name,
            image: props.image,
            age: props.age,
            depart: props.depart,
            stars: props.stars
        });
    }

    const handleButtonClick = ()=>{
        setEmpDetail();
        navigate('/employee-data');
    }
    

    return (
        
        <>
            <div className="empl_card">
                <img src={props.image} alt="profile photo"></img>
                <h2>{props.name}</h2>
                <div>{props.age} yrs</div>
                <div>{props.depart} Department</div>
                <div id="star_box">
                    <Stars stars={props.stars}/>
                </div>
                <ul id="icons">
                    <button className="eye" onClick={handleButtonClick}><i className="fa-solid fa-eye"></i></button>
                    <button className="eye" style={{"padding":"2px"}} onClick={()=>{update_arr(prev => [...prev, props])}}><i className="fa-solid fa-bookmark"></i></button>
                    <button className="eye" style={{"padding":"3px"}}><i className="fa-solid fa-up-long"></i></button>
                </ul>
            </div>

        </>
    );

};

export default Card;