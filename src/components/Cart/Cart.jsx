import { Container, Row, Col, Card, Button, Form, InputGroup } from "react-bootstrap"
import { Link, useNavigate } from "react-router-dom"
import { useCart } from "../../context/CartContext"
import styles from "./Cart.module.css"

function Cart() {
    const {
        cart,
        clearCart,
        getCartTotal,
        removeProduct
    } = useCart()

    const navigate = useNavigate()

    const handleCheckout = () => {
        clearCart()
        alert("Gracias por comprar")
        navigate("/productos")
    }

    if (cart.length === 0) {
        return (
            <Container className={`py-5 ${styles.emptyContainer}`}>
                <Card className="text-center shadow-sm mx-auto" style={{ maxWidth: "520px" }}>
                    <Card.Body className="p-4 p-md-5">
                        <Card.Title as="h1" className="h4 mb-2">
                            El carrito está vacío
                        </Card.Title>

                        <Card.Text className="text-secondary mb-4">
                            Agrega productos para continuar la compra
                        </Card.Text>

                        <Button variant="success" as={Link} to="/productos">
                            Ver Productos
                        </Button>
                    </Card.Body>
                </Card>
            </Container>
        )
    }

    return (
        <Container className={`py-4 ${styles.cartContainer}`}>
            <h2 className={`mb-4 ${styles.cartTitle}`}>Carrito de compra</h2>

            <Row className="g-4">
                <Col xs={12} lg={8}>
                    <div className="d-flex flex-column gap-3">
                        {cart.map((item) => (
                            <Card key={item.id} className={`shadow-sm ${styles.cartItem}`}>
                                <Card.Body>
                                    <Row className="align-items-center g-3">
                                        <Col xs={4} sm={3}>
                                            <img
                                                src={item.imgUrl}
                                                alt={item.name}
                                                className={`img-fluid rounded ${styles.imgCartProduct}`}
                                            />
                                        </Col>

                                        <Col xs={8} sm={5}>
                                            <Card.Title as="h3" className="h6 mb-1">
                                                {item.name}
                                            </Card.Title>
                                            <p className="text-secondary small mb-1">
                                                Cantidad: {item.quantity}
                                            </p>
                                            <p className="text-secondary small mb-0">
                                                Precio unitario: ${Number(item.price).toLocaleString("es-Ar")}
                                            </p>
                                        </Col>

                                        <Col xs={12} sm={4} className="d-flex flex-sm-column align-items-center align-items-sm-end justify-content-between gap-2">
                                            <span className="fw-semibold">
                                                Subtotal: ${Number(item.price * item.quantity).toLocaleString("es-Ar")}
                                            </span>

                                            <Button
                                                type="button"
                                                variant="outline-danger"
                                                size="sm"
                                                onClick={() => removeProduct(item.id)}
                                            >
                                                Eliminar producto
                                            </Button>
                                        </Col>
                                    </Row>
                                </Card.Body>
                            </Card>
                        ))}
                    </div>
                </Col>

                <Col xs={12} lg={4}>
                    <Card className={`shadow-sm ${styles.summaryCard}`}>
                        <Card.Body className="d-flex flex-column gap-3">
                            <Card.Title as="h3" className="h5 mb-0">
                                Resumen de compra
                            </Card.Title>

                            <Form.Group controlId="couponCode">
                                <Form.Label className="small text-secondary mb-1">
                                    Cupón de descuento
                                </Form.Label>
                                <InputGroup>
                                    <Form.Control
                                        type="text"
                                        placeholder="Ingresá tu código"
                                    />
                                    <Button type="button" variant="outline-success">
                                        Aplicar
                                    </Button>
                                </InputGroup>
                            </Form.Group>

                            <hr className="my-1" />

                            <div className="d-flex justify-content-between align-items-center">
                                <span className="fw-semibold">Total a pagar:</span>
                                <span className="h5 mb-0 fw-bold">
                                    ${Number(getCartTotal()).toLocaleString("es-Ar")}
                                </span>
                            </div>

                            <div className="d-grid gap-2 mt-2">
                                <Button
                                    type="button"
                                    variant="success"
                                    onClick={handleCheckout}
                                >
                                    Finalizar Compra
                                </Button>

                                <Button
                                    type="button"
                                    variant="outline-success"
                                    onClick={clearCart}
                                >
                                    Vaciar Carrito
                                </Button>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    )
}

export default Cart
