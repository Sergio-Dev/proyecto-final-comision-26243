import Form from "react-bootstrap/Form"
import Row from "react-bootstrap/Row"
import Col from "react-bootstrap/Col"
import Button from "react-bootstrap/Button"
import InputGroup from "react-bootstrap/InputGroup"

import styles from "./ProductFormEdit.module.css";

function ProductFormEdit({
    dataForm,
    handleChange,
    handleSubmit,
    modeEdit = false,
    cancelEdit
}) {
    return (
        <Form onSubmit={handleSubmit} className={styles.form}>
            <Row className="g-3">
                <Col xs={12} md={6}>
                    <Form.Group controlId="productId">
                        <Form.Label>ID</Form.Label>
                        <Form.Control
                            type="text"
                            name="id"
                            value={dataForm.id}
                            onChange={handleChange}
                            disabled={modeEdit}
                            required
                            placeholder="Ej: 20"
                        />
                    </Form.Group>
                </Col>

                <Col xs={12} md={6}>
                    <Form.Group controlId="productName">
                        <Form.Label>Nombre</Form.Label>
                        <Form.Control
                            type="text"
                            name="name"
                            value={dataForm.name}
                            onChange={handleChange}
                            required
                            placeholder="Nombre del producto"
                        />
                    </Form.Group>
                </Col>

                <Col xs={12} md={6}>
                    <Form.Group controlId="productPrice">
                        <Form.Label>Precio</Form.Label>
                        <InputGroup>
                            <InputGroup.Text>$</InputGroup.Text>
                            <Form.Control
                                type="number"
                                name="price"
                                value={dataForm.price}
                                onChange={handleChange}
                                min="0.01"
                                step="0.01"
                                required
                                placeholder="0.00"
                            />
                        </InputGroup>
                    </Form.Group>
                </Col>

                <Col xs={12} md={6}>
                    <Form.Group controlId="productStock">
                        <Form.Label>Stock</Form.Label>
                        <Form.Control
                            type="number"
                            name="stock"
                            value={dataForm.stock}
                            onChange={handleChange}
                            min="0"
                            step="1"
                            required
                            placeholder="0"
                        />
                    </Form.Group>
                </Col>

                <Col xs={12}>
                    <Form.Group controlId="productImgUrl">
                        <Form.Label>Imagen (URL)</Form.Label>
                        <Form.Control
                            type="url"
                            name="imgUrl"
                            value={dataForm.imgUrl}
                            onChange={handleChange}
                            placeholder="https://ejemplo.com/imagen.jpg"
                        />
                    </Form.Group>
                </Col>

                <Col>
                    <Form.Group className="my-1" id="formGridCheckbox">
                        <Form.Check 
                            type="checkbox" 
                            id="isOnSale" 
                            name="isOnSale"
                            checked={Boolean(dataForm.isOnSale)}
                            label="Producto en oferta" 
                            onChange={handleChange}
                        />
                    </Form.Group>
                </Col>

                <Col xs={12}>
                    <Form.Group controlId="productDetails">
                        <Form.Label>Detalles</Form.Label>
                        <Form.Control
                            as="textarea"
                            rows={3}
                            name="details"
                            value={dataForm.details}
                            onChange={handleChange}
                            placeholder="Descripción o características del producto..."
                            className={styles.textarea}
                        />
                    </Form.Group>
                </Col>
            </Row>

            <div className="d-flex flex-column-reverse flex-sm-row justify-content-end gap-2 mt-4">
                {modeEdit && (
                    <Button
                        type="button"
                        variant="outline-success"
                        onClick={cancelEdit}
                    >
                        Cancelar edición
                    </Button>
                )}

                <Button type="submit" variant="success">
                    {modeEdit ? "Actualizar producto" : "Guardar producto"}
                </Button>
            </div>
        </Form>
    )
}

export default ProductFormEdit;
