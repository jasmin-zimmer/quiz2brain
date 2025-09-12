import { Container, Nav, Navbar, NavbarToggle, NavbarOffcanvas, OffcanvasHeader, OffcanvasBody } from "react-bootstrap";
import "../styles/_sidebar.scss"
import Logo from "../assets/logo.png"
import { Link } from "react-router-dom";
import CustomButton from "./CustomButton";


export default function Sidebar() {
    return (
        <Navbar expand="md">
            <NavbarToggle className="ms-auto"/>
        
                <NavbarOffcanvas
                    id="offcanvasNavbar-expand-md"
                    placement="end"
                    className="flex-column custom-sidebar">
                        
                    <OffcanvasHeader closeButton className="px-4 pt-4"></OffcanvasHeader>
                    
                    <OffcanvasBody className="flex-column custom-sidebar rounded-2 p-md-2 p-lg-4">
                        
                        <Container className="logo_container mb-5 mt-md-3">
                            <img src={Logo} className="me-3"alt="Logo aus einem Buch und einer Glühbirne"/>
                            <h2 className="fw-bold">Brain2Quiz</h2>
                        </Container>
                        <Nav className="flex-column">
                            
                            <Nav.Item>
                                <CustomButton color="bg-green-100" className="mb-3">
                                    <Nav.Link class="nav-link active mb-0" aria-current="page" as={Link} to="/"><i class="bi bi-plus-lg h4 me-2"></i>Neues Quiz</Nav.Link>
                                </CustomButton>
                                
                            </Nav.Item>
                            <Nav.Item>
                                <Nav.Link class="nav-link active mb-3" aria-current="page"as={Link} to="/"><i class="bi bi-house-door-fill h4 me-2"></i>Dashboard</Nav.Link>
                            </Nav.Item>
                            <Nav.Item >
                                <Nav.Link class="nav-link active mb-3" aria-current="page"as={Link} to="/entdecke"><i class="bi bi-book-fill h4 me-2"></i>Entdecke</Nav.Link>
                            </Nav.Item>
                            
                            <Nav.Item>
                                <Nav.Link class="nav-link active mb-3" aria-current="page"as={Link} to="/meine-Quizzes"><i class="bi bi-bookmark-fill h4 me-2"></i>Meine Quizzes</Nav.Link>
                            </Nav.Item>
                            
                            <Nav.Item>
                                <Nav.Link class="nav-link active mb-3" aria-current="page"as={Link} to="/profil"><i class="bi bi-person-fill h4 me-2"></i>Mein Profil</Nav.Link>
                            </Nav.Item>  
                        </Nav>

                    </OffcanvasBody>

                        
                </NavbarOffcanvas>     
            
        </Navbar>
           
            
        
    )
}