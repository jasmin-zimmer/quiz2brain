import { Col, Container, Row } from "react-bootstrap";
import TeacherImg from "../assets/teacher.png"

export default function Explore() {

    return(
      <>
        {/* oberer Banner */}
        <div className="bg-green-500 rounded d-flex justify-space-between">
          <div>
            <h1>Themenübersicht</h1>
            <p>Entdecke die verschiedenen Themenbereiche</p>
          </div>
          <img src={TeacherImg} className="col-4 col-md-4" alt="Illustration eines Lehrers"/>
         </div>

        {/* Unterer Content-Bereich */}
        <Container>
          <div>
            <p className="p-small">Kategorien</p>
            <Container>
              <Row>
                <Col xs={6} md={2} className="bg-green-300">
                  <h1>jfjf</h1>
                </Col>
                 <Col xs={6} md={2} className="bg-pink-300">
                  <h1>jfjf</h1>
                </Col>
                 <Col xs={6} md={2} className="bg-green-300">
                  <h1>jfjf</h1>
                </Col>
                 <Col xs={6} md={2} className="bg-pink-300">
                  <h1>jfjf</h1>
                </Col>
                 <Col xs={6} md={2} className="bg-green-300">
                  <h1>jfjf</h1>
                </Col>
                 <Col xs={6} md={2} className="bg-pink-300">
                  <h1>jfjf</h1>
                </Col>
              </Row>
            </Container>
          </div>
          
        </Container>
      </>
    )
}