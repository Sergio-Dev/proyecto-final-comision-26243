import Container from "react-bootstrap/Container"
import Button from "react-bootstrap/Button"
import Modal from "react-bootstrap/Modal"
import Spinner from "react-bootstrap/Spinner"
import Alert from "react-bootstrap/Alert"


import styles from "./Gestion.module.css"
import { useEffect, useState } from "react"
import { readProducts, createProduct, updateProduct, deleteProduct } from "../../services/productsServices"
import ProductFormEdit from "../ProductForm/ProductFormEdit"
import ProductListManagement from "../ProductListManagement/ProductListManagement"

const estadoInicialForm = {
    id: "",
    name: "",
    price: "",
    stock: "",
    imgUrl: "",
    isOnSale: false,
    details: ""
}

function Gestion() {
    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [dataForm, setDataForm] = useState(estadoInicialForm)
    const [productEdit, setProductEdit] = useState(null)
    const [showModal, setShowModal] = useState(false)

    useEffect(() => {
        const loadProducts = async () => {
            try {
                const data = await readProducts()
                setProducts(data)
            } catch (error) {
                setError(error.message)
            } finally {
                setLoading(false)
            }
        }
        loadProducts()
    }, [])

    //modal
    const handleOpenCreateModal = () => {
        setProductEdit(null)
        setDataForm(estadoInicialForm)
        setShowModal(true)
    }

    const handleCloseModal = () => {
        setShowModal(false)
        setProductEdit(null)
        setDataForm(estadoInicialForm)
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        const product = {
            id: dataForm.id.trim(),
            name: dataForm.name.trim(),
            price: Number(dataForm.price),
            stock: Number(dataForm.stock),
            imgUrl: dataForm.imgUrl.trim(),
            isOnSale: Boolean(dataForm.isOnSale),
            details: dataForm.details.trim(),
        }

        if (
            !product.id ||
            !product.name ||
            dataForm.price.trim() === "" ||
            !Number.isFinite(product.price) ||
            product.price <= 0 ||
            dataForm.stock.trim() === "" ||
            !Number.isInteger(product.stock) ||
            product.stock < 0
        ) {
            alert("Verifique los datos ingresados.");
            return;
        }

        try {
            if (productEdit) {
                const updated = await updateProduct(product);

                setProducts((prev) =>
                    prev.map((product) =>
                        product.id === updated.id ? updated : product
                    )
                );

                setProductEdit(null);
                setShowModal(false)
                alert("Producto actualizado correctamente.");

            } else {
                const created = await createProduct(product);

                if (!created) {
                    alert("Ya existe un producto con ese ID.");
                    return;
                }

                setProducts((prev) => [...prev, created]);
                setShowModal(false)
                alert("Producto creado correctamente.");
            }

            setDataForm(estadoInicialForm);

        } catch (error) {
            console.error(error);
            alert("No se pudo guardar el producto.");
        }
        
    }

    const modeEdit = Boolean(productEdit)

    const handleChange = (evento) => {
        const { name, value, type, checked } = evento.target;

        setDataForm((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value
        }));

    };

    const handleEdit = (product) => {
        setProductEdit({ ...product })
        setDataForm({
            id: product.id ?? "",
            name: product.name ?? "",
            price: String(product.price ?? ""),
            stock: String(product.stock ?? ""),
            imgUrl: product.imgUrl ?? "",
            isOnSale: Boolean(product.isOnSale),
            details: product.details ?? ""
        });
        setShowModal(true)
    }

    const cancelEdit = () => {
        handleCloseModal()
    }

    const handleDelete = async (id) => {

        const confirmar = window.confirm(
            "¿Desea eliminar este producto? Esta acción no se puede deshacer."
        );

        if (!confirmar) {
            return;
        }

        try {
            await deleteProduct(id);

            setProducts((prev) =>
                prev.filter((prod) => prod.id !== id)
            );

            if (productEdit?.id === id) {
                setProductEdit(null);
            }

            alert("Producto eliminado correctamente.");

        } catch (error) {
            console.error(error);
            alert("No se pudo eliminar el producto.");
        }
    };

    if (loading) {
        return (
            <Container className="my-5 d-flex justify-content-center">
                <Spinner animation="border" role="status">
                    <span className="visually-hidden">Cargando Productos...</span>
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

    return (
        <Container className={`py-4 ${styles.container}`}>
            <div className="d-flex flex-column flex-sm-row justify-content-between align-items-stretch align-items-sm-center gap-2 mb-4">
                <h2 className="mb-0 text-secondary">Gestión de productos</h2>

                <Button
                    type="button"
                    variant="success"
                    onClick={handleOpenCreateModal}
                    className={styles.addBtn}
                >
                    + Agregar producto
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
                        {modeEdit ? "Editar producto" : "Agregar producto"}
                    </Modal.Title>
                </Modal.Header>

                <Modal.Body>
                    <ProductFormEdit
                        dataForm={dataForm}
                        handleChange={handleChange}
                        handleSubmit={handleSubmit}
                        modeEdit={modeEdit}
                        cancelEdit={cancelEdit}
                    />
                </Modal.Body>
            </Modal>

            <section className={styles.listSection}>
                <ProductListManagement
                    products={products}
                    handleEdit={handleEdit}
                    handleDelete={handleDelete}
                />
            </section>
        </Container>
    );
}

export default Gestion
