import { Nav, NavLink } from "react-bootstrap";


export default function Sidebar() {
    return (
        <div>
           
            <Nav>
                <Nav.Link as={NavLink} to="/">Dashboard</Nav.Link>                
            </Nav>
        </div>
    )
}