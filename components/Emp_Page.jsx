import { useContext } from "react"
import { EmpContext } from "../src/App"
import { Stars } from "./Stars";

export const Emp_Page = () => {

    const {emp_detail} = useContext(EmpContext);

    return (
        <>
            <span className="emp"><img style={{"borderRadius": "100px", "border": "5px solid white"}} src={emp_detail.image} alt="profile_picture"/></span>
            <h1 className="emp_name">Name: {emp_detail.name}</h1>
            <h2 className="emp_age">Age: {emp_detail.age}</h2>
            <h3 className="emp_depart">Department: {emp_detail.depart}</h3>
            <h4 className="emp_stars">
                <Stars stars={emp_detail.stars}/>
            </h4>
        </>
    )
}
