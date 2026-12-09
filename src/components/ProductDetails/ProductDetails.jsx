import { useEffect, useState } from "react"
import { Link, useParams } from "react-router-dom"
import { Container, Card, Row, Col, Button, Spinner, Alert, Badge } from "react-bootstrap"
import { readProducts } from "../../services/productsServices"
import styles from "./ProductDetails.module.css"

function ProductDetails() {
    const { id } = useParams()
    const [products, setProducts] = useState([])
    const [error, setError] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        readProducts()
            .then((data) => {
                setProducts(data)
            })
            .catch((error) => {
                setError(error.message)
            })
            .finally(() => {
                setLoading(false)
            })
    }, [])

    if (loading) {
        return (
            <Container className="my-5 d-flex justify-content-center">
                <Spinner animation="border" role="status">
                    <span className="visually-hidden">Cargando datos del producto...</span>
                </Spinner>
            </Container>
        )
    }

    if (error) {
        return (
            <Container className="py-4">
                <Alert variant="danger" className="mb-0">
                    Error: {error}
                </Alert>
            </Container>
        )
    }

    const product = products.find((item) => String(item.id) === String(id))

    if (!product) {
        return (
            <Container className="py-5">
                <Alert variant="warning">
                    Producto no encontrado.
                </Alert>
                <Button as={Link} to="/productos" variant="outline-secondary">
                    Volver a Productos
                </Button>
            </Container>
        )
    }

    return (
        <Container className={`py-4 ${styles.detailsContainer}`}>
            <Card className={`shadow-sm ${styles.card}`}>
                <Row className="g-0">
                    <Col xs={12} md={6} className="d-flex align-items-center justify-content-center p-3 p-md-4 bg-light">
                        <div className={styles.imgContainer}>
                            <img
                                src={product.imgUrl}
                                alt={product.name}
                                className={styles.imgCard}
                            />
                        </div>
                    </Col>

                    <Col xs={12} md={6}>
                        <Card.Body className={`p-4 d-flex flex-column h-100 ${styles.contentCard}`}>
                            <div className="mb-2">
                                <Badge bg={product.stock > 0 ? "success" : "secondary"}>
                                    {product.stock > 0 ? `Stock: ${product.stock}` : "Sin stock"}
                                </Badge>
                            </div>

                            <Card.Title as="h2" className={`h3 mb-3 ${styles.nameCard}`}>
                                {product.name}
                            </Card.Title>

                            <p className={`h4 mb-4 ${styles.priceCard}`}>
                                ${Number(product.price).toLocaleString("es-Ar")}
                            </p>

                            <hr className="my-2" />

                            <div className="my-3">
                                <h3 className="h6 text-uppercase text-secondary mb-2">
                                    Detalles del producto
                                </h3>
                                <p className={`mb-0 ${styles.detailsText}`}>
                                    {product.details}
                                </p>
                            </div>

                            <div className="mt-auto pt-3 d-flex flex-wrap gap-2">
                                <Button
                                    as={Link}
                                    to="/productos"
                                    variant="outline-secondary"
                                >
                                    Volver a Productos
                                </Button>
                            </div>
                        </Card.Body>
                    </Col>
                </Row>
            </Card>
        </Container>
    )
}

export default ProductDetails
