import Sidebar from "./Sidebar"
import MainContainer from "./MainContainer"
import { Container, Col, Navbar, Row } from "react-bootstrap";
import "../styles/global.scss"



export default function Layout() {
    return (

        <div className="fluid layout-container p-3 pt-md-4 m-auto">
            <Row>
            <Col xs={12} md={3} xl={3} className="d-flex">
                {/*Sidebar auf großen Bildschirmen sichtbar*/}
                <Sidebar className=""/>
            </Col>
            <Col xs={12}  md={9} xl={9}>
                <MainContainer/>
            </Col>
           </Row>
            
        </div>)}