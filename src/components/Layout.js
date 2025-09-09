import MobileBar from "./MobileBar"
import Sidebar from "./Sidebar"
import MainContainer from "./MainContainer"


export default function Layout() {
    return (
        <div>
            {/*Sidebar auf großen Bildschirmen sichtbar*/}
            <Sidebar/>
            <MainContainer/>
            {/*Sidebar auf kleine Bildschirmen sichtbar*/}
            <MobileBar/>
        </div>)}