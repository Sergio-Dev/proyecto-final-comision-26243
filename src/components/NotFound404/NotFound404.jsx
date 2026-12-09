import Container from "react-bootstrap/Container"
import Row from "react-bootstrap/Row"
import Col from "react-bootstrap/Col"
import Button from "react-bootstrap/Button"
import { Link } from "react-router-dom" 

function NotFound404(){

    return(
        <Container className="py-5 text-center">
            <Row className="justify-content-center">
                <Col xs={12} md={8} lg={6} className="py-4">
                    <p className="display-1 fw-bold text-success mb-2">404</p>
                    <h2 className="h3 fw-bold mb-3">Pagina no encontrada</h2>
                    <hr />
                    <Button as={Link} to={"/"} variant="success">
                        Volver al inicio
                    </Button>
                </Col>
            </Row>
        </Container>
    )
}

export default NotFound404
