import Sidebar from "./Sidebar"
import MainContainer from "./MainContainer"
import { Container, Col, Navbar, Row } from "react-bootstrap";
import "../styles/global.scss"



export default function Layout() {
    return (
        <div className="fluid layout-container">
            <Row>
            <Col xs={12} md={3} lg={3}>
                {/*Sidebar auf großen Bildschirmen sichtbar*/}
                <Sidebar/>
            </Col>
            <Col xs={12}  md={9} lg={9}>
                <MainContainer/>
            </Col>
           </Row>
            
        </div>)}