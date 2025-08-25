import Header from "../../Molecules/Header/Header";
import Navegation from "../../Molecules/Header/Navegation";
import { Outlet } from "react-router-dom";
function HeaderSections() {
    return ( 
        <>
        <Header></Header>
        <Navegation></Navegation>
        <Outlet></Outlet>
        </>
    );
}

export default HeaderSections;