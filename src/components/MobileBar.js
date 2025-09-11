import { Container, Navbar, Nav } from "react-bootstrap";
import "../styles/_navbar.scss"

export default function MobileSidebar() {
    return(
    <Navbar className="custom-navbar fixed-bottom d-md-none">
        <h1>jfjf</h1>
        <Container className="">
            <Nav.Item>
                <Nav.Link class="nav-link active" aria-current="page" to="/"><i class="bi bi-house-door-fill h4"></i></Nav.Link>
            </Nav.Item>
            <Nav.Item >
                <Nav.Link class="nav-link active" aria-current="page" to="/"><i class="bi bi-book-fill h4"></i></Nav.Link>
            </Nav.Item>
            
            <Nav.Item className="center">
                <Nav.Link class="nav-link active " aria-current="page" to="/"><i class="bi bi-plus-lg h4"></i></Nav.Link>
            </Nav.Item>
            
            <Nav.Item>
                <Nav.Link class="nav-link active" aria-current="page" to="/"><i class="bi bi-bookmark-fill h4"></i></Nav.Link>
            </Nav.Item>
            
            <Nav.Item>
                <Nav.Link class="nav-link active" aria-current="page" to="/"><i class="bi bi-person-fill h4"></i></Nav.Link>
            </Nav.Item>
            

        </Container>
        

    </Navbar>
    )
}

