import { Container, Nav, Navbar } from "react-bootstrap";
import "../styles/_sidebar.scss"


export default function Sidebar() {
    return (
        <div className=" bg-green-300">
            <Navbar className="flex-column custom-sidebar expand">
                <Container>
                    
                </Container>
                 <Nav.Item className="center">
                    <Nav.Link class="nav-link active " aria-current="page" to="/"><i class="bi bi-plus-lg h4"></i>Neues Quiz</Nav.Link>
                </Nav.Item>
                <Nav.Item>
                    <Nav.Link class="nav-link active" aria-current="page" to="/"><i class="bi bi-house-door-fill h4"></i>Dashboard</Nav.Link>
                </Nav.Item>
                <Nav.Item >
                    <Nav.Link class="nav-link active" aria-current="page" to="/entdecke"><i class="bi bi-book-fill h4"></i>Entdecke</Nav.Link>
                </Nav.Item>
                
                <Nav.Item>
                    <Nav.Link class="nav-link active" aria-current="page" to="/meine-Quizzes"><i class="bi bi-bookmark-fill h4"></i>Meine Quizzes</Nav.Link>
                </Nav.Item>
                
                <Nav.Item>
                    <Nav.Link class="nav-link active" aria-current="page" to="/profil"><i class="bi bi-person-fill h4"></i>Mein Profil</Nav.Link>
                </Nav.Item>          
            </Navbar>
        </div>
    )
}