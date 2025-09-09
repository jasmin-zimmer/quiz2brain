import { Nav, NavLink } from "react-bootstrap";


export default function Sidebar() {
    return (
        <div>
            <Nav className="flex-column nav-custom">
                <Nav.Link as={NavLink} to="/"><i class="bi bi-house"></i>Dashboard</Nav.Link>       
                <Nav.Link as={NavLink} to="/">Dashboard</Nav.Link>           
            </Nav>
        </div>
    )
}