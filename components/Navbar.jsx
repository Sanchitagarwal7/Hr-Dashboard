import React, { useContext } from "react";
import { useNavigate } from "react-router";
import { EmpContext } from '../src/App';

const Navbar = () => {

    const {setSearchQuery} = useContext(EmpContext);
    const navigate = useNavigate();

    const handleClick = ()=>{
        navigate('/bookmarks');
    }

    return (
        <>
            <div id="navbar">
                <ul>
                    <button style={{"all": "unset"}} onClick={()=> navigate('/')}>
                        <ul id="dashboard_icon">
                            <span><i className="fa-brands fa-google-scholar"></i></span>
                            <span>H<span style={{"color": "#ce3d3d"}}>R</span>Dashboard</span>
                        </ul>
                    </button>
                    <ul style={{"display":"flex", "flexDirection":"row"}}>
                        <button style={{"marginTop":"10px", "all":"unset"}} onClick={handleClick}><i className="fa-solid fa-bookmark"></i></button>
                        <form action="/action_page.php">
                            <input id="search_field" type="text" placeholder="Search" name="search" onChange={(event) => setSearchQuery(event.target.value)}/>
                            <button type="submit" id="submit_btn"><i className="fa-solid fa-magnifying-glass"></i></button>
                        </form>
                    </ul>
                </ul>
            </div>
        </>
    );
};

export default Navbar;