import Form from "react-bootstrap/Form"
import Row from "react-bootstrap/Row"
import Col from "react-bootstrap/Col"
import Button from "react-bootstrap/Button"


function CouponForm({dataForm, handleChange, handleSubmit}) {
    return (
        <Form onSubmit={handleSubmit} >
            <Row className="g-3">
                <Col xs={12} md={6}>
                    <Form.Group controlId="couponId">
                        <Form.Label>ID</Form.Label>
                        <Form.Control
                            type="text"
                            name="id"
                            value={dataForm.id}
                            onChange={handleChange}
                            required
                            placeholder="Ej: 20"
                        />
                    </Form.Group>
                </Col>

                <Col xs={12} md={6}>
                    <Form.Group controlId="couponCoupon">
                        <Form.Label>Cupon</Form.Label>
                        <Form.Control
                            type="text"
                            name="coupon"
                            value={dataForm.coupon}
                            onChange={handleChange}
                            required
                            placeholder="Codigo del cupon"
                        />
                    </Form.Group>
                </Col>

                <Col xs={12} md={6}>
                    <Form.Group controlId="couponDiscount">
                        <Form.Label>Descuento (%)</Form.Label>
                        <Form.Control
                            type="number"
                            name="couponDiscount"
                            value={dataForm.couponDiscount}
                            onChange={handleChange}
                            min="0"
                            step="1"
                            required
                            placeholder="0"
                        />
                    </Form.Group>
                </Col>

            </Row>

            <div className="d-flex flex-column-reverse flex-sm-row justify-content-end gap-2 mt-4">
                <Button type="submit" variant="success">
                    Guardar cupon
                </Button>
            </div>
        </Form>
    )
}

export default CouponForm
