import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { FaCartShopping } from "react-icons/fa6";
import { MdLogout } from "react-icons/md";
import Badge from 'react-bootstrap/Badge';
import NavDropdown from 'react-bootstrap/NavDropdown';

import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext'
import { useAuth } from '../../context/AuthContext';

function Header() {
  const { getCartQuantity } = useCart()
  const totalItems = getCartQuantity()

  const { user, logout } = useAuth()

  return (
    <Navbar expand="lg" bg='success' data-bs-theme="dark" >
      <Container >
        <Navbar.Brand as={Link} to={"/"} className='fs-1 fw-bold'>
          Remix.
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="navbarScroll" />
        <Navbar.Collapse id="navbarScroll">
          <Nav
            className="mx-auto my-2 my-lg-0 gap-2"
            style={{ maxHeight: '100px' }}
            navbarScroll
          >
            <Nav.Link as={Link} to={"/"} >Inicio</Nav.Link>
            <Nav.Link as={Link} to={"/productos"}>Productos</Nav.Link>
            <Nav.Link as={Link} to={"/nosotros"}>Nosotros</Nav.Link>

            {user?.rol === "admin" && (
              <>
                <Nav.Link as={Link} to={"/gestion"}>Gestion de productos</Nav.Link>
                <Nav.Link as={Link} to={"/gestion-cupones"}>Cupones</Nav.Link>
              </>
            )}
          </Nav>

          <div className="d-flex align-items-center gap-4">
            {user ? (
              <>
                <NavDropdown className='text-white' title={user.email} id="basic-nav-dropdown" data-bs-theme="light">
                  <NavDropdown.Item onClick={logout}>
                    <MdLogout /> Cerrar Sesion
                  </NavDropdown.Item>
                </NavDropdown>
              </>
            ) : (
              <Nav.Link as={Link} to={"/login"} className='text-nowrap fw-medium text-white'>
                Iniciar Sesion
              </Nav.Link>
            )}

            <Nav.Link as={Link} to={"/carrito"} href="#carrito" className='position-relative d-inline-block text-white'>
              <FaCartShopping className='fs-3' />
              <Badge
                pill
                bg='danger'
                className='position-absolute top-0 start-100 translate-middle'
                style={{ fontSize: '0.65rem' }}
              >
                {totalItems > 0 && <span>{totalItems}</span>}
              </Badge>
            </Nav.Link>
          </div>

        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header;
