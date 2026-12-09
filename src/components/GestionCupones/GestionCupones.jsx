import Container from "react-bootstrap/Container"
import Alert from "react-bootstrap/Alert"
import Spinner from "react-bootstrap/Spinner"
import Button from "react-bootstrap/Button"
import Modal from "react-bootstrap/Modal"

import { useEffect, useState } from "react";
import { createCoupon, readCoupons, deleteCoupon } from "../../services/couponsService";
import CouponListManagement from "../CouponListManagement/CouponListManagement";
import CouponForm from "../CouponForm/CouponForm";

const estadoInicialCuponForm = {
    id: "",
    coupon: "",
    couponDiscount: ""
}

function GestionCupones() {

    const [coupons, setCoupons] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    const [dataForm, setDataForm] = useState(estadoInicialCuponForm)
    const [showModal, setShowModal] = useState(false)

    useEffect(() => {
        const loadCoupons = async () => {
            try {
                const data = await readCoupons()
                setCoupons(data)
            } catch (error) {
                setError(error.message)
            } finally {
                setLoading(false)
            }
        }
        loadCoupons()
    }, [])

    const handleOpenCreateModal = () => {
        setDataForm(estadoInicialCuponForm)
        setShowModal(true)
    }

    const handleCloseModal = () => {
        setShowModal(false)
        setDataForm(estadoInicialCuponForm)
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        const coupon = {
            id: dataForm.id.trim(),
            coupon: dataForm.coupon.trim(),
            couponDiscount: Number(dataForm.couponDiscount)
        }

        if(
            !coupon.id ||
            !coupon.coupon ||
            dataForm.couponDiscount.trim() === "" ||
            !Number.isInteger(coupon.couponDiscount) ||
            coupon.couponDiscount < 0 || 
            coupon.couponDiscount > 100 

        ){
            alert("Verifique los datos ingresados")
            return
        }

        try{
            const created = await createCoupon(coupon)

            if(!created){
                alert("Ya existe un cupon con ese ID")
                return
            }

            setCoupons((prev) => [...prev, created])
            setShowModal(false)
            alert("Cupon creado correctamente")
            
            setDataForm(estadoInicialCuponForm)
        } catch (error){
            console.error(error)
            alert("No se puede guardar el cupon")
        }
    }

    const handleChange = (evento) => {
        const { name, value} = evento.target;

        setDataForm((prev) => ({
            ...prev,
            [name]: value
        }));

    };

    const handleDelete = async (id) => {
        const confirmar = window.confirm(
            "¿Desea eliminar el cupon? Esta accion no se puede deshacer" 
        )

        if(!confirmar){
            return
        }

        try{
            await deleteCoupon(id)

            setCoupons((prev) => 
                prev.filter((coupon) => coupon.id !== id)
            )

            alert("Cupon eliminado correctamente")
        } catch (error){
            console.error(error)
            alert("No se puedo eliminar el cupon")
        }
    }

    if (loading) {
        return (
            <Container className="py-5 d-flex align-items-center gap-2">
                <Spinner animation="border" size="sm" />
                <span>Cargando cupones...</span>
            </Container>
        )
    }

    if (error) {
        <Container className="py-4">
            <Alert variant="danger" className="mb-0">
                Error: {error}
            </Alert>
        </Container>
    }

    return (
        <Container className={`py-4`}>

            <div className="d-flex flex-column flex-sm-row justify-content-between align-items-stretch align-items-sm-center gap-2 mb-4">
                <h2 className="mb-0 text-secondary">Gestión de cupones</h2>

                <Button
                    type="button"
                    variant="success"
                    onClick={handleOpenCreateModal}
                >
                    + Agregar cupon
                </Button>
            </div>

            <Modal
                show={showModal}
                onHide={handleCloseModal}
                centered
                size="lg"
                backdrop="static"

            >
                <Modal.Header closeButton>
                    <Modal.Title>
                        Agregar cupon
                    </Modal.Title>
                </Modal.Header>

                <Modal.Body>
                    <CouponForm
                        dataForm={dataForm}
                        handleChange={handleChange}
                        handleSubmit={handleSubmit}
                    />
                </Modal.Body>
            </Modal>
            
            <section >
                <CouponListManagement
                    coupons={coupons}
                    handleDelete={handleDelete}
                />
            </section>

        </Container>
    )
}

export default GestionCupones
