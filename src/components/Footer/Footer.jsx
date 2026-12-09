import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Nav from 'react-bootstrap/Nav';
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="border-top mt-auto py-4 bg-success">
      <Container data-bs-theme="dark">
        <Row className="gy-4">
          <Col xs={12} md={4}>
            <h5 className="fw-bold text-white">Remix</h5>
            <p className="text-muted small mb-0">
              Los mejores productos y ofertas de la semana en un solo lugar.
            </p>
          </Col>

          <Col xs={6} md={4}>
            <h5 className="fw-bold text-white">Navegacion</h5>
            <Nav className="flex-column">
              <Nav.Link as={Link} to={"/"} className="px-0 py-1 text-muted">
                Inicio
              </Nav.Link>
              <Nav.Link as={Link} to={"/productos"} className="px-0 py-1 text-muted">
                Productos
              </Nav.Link>
              <Nav.Link as={Link} to={"/nosotros"} className="px-0 py-1 text-muted">
                Nosotros
              </Nav.Link>
            </Nav>
          </Col>

          <Col xs={6} md={4}>
            <h5 className="fw-bold text-white">Contacto</h5>
            <p className="text-muted small mb-1">contacto@remix.com</p>
            <p className="text-muted small mb-0">Buenos Aires, Argentina</p>
          </Col>
        </Row>

        <hr className="my-3" />

        <div className="text-center text-muted small">
          © 2026 Remix. Todos los derechos reservados.
        </div>
      </Container>
    </footer>
  );
}

export default Footer
