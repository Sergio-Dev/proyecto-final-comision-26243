import Table from "react-bootstrap/Table"
import Button from "react-bootstrap/Button"
import Alert from "react-bootstrap/Alert"

import styles from "./ProductListManagement.module.css";
import { FaEdit } from "react-icons/fa";
import { FaTrash } from "react-icons/fa";

function ProductListManagement({ products, handleEdit, handleDelete }) {

    if (products.length === 0) {
        return <Alert variant="secondary">No hay productos cargados.</Alert>
    }

	return (
        <div className={styles.tableWrapper}>
            <Table striped hover responsive className={`align-middle mb-0 ${styles.table}`}>
                <thead>
                    <tr>
                        <th>Producto</th>
                        <th className="d-none d-md-table-cell">Detalles</th>
                        <th>Precio</th>
                        <th>Stock</th>
                        <th className="text-end">Acciones</th>
                    </tr>
                </thead>

                <tbody>
                    {products.map((product) => (
                        <tr key={product.id}>
                            <td className="fw-semibold">{product.name}</td>

                            <td className={`d-none d-md-table-cell text-secondary ${styles.detailsCell}`}>
                                {product.details}
                            </td>

                            <td className="text-nowrap">
                                ${Number(product.price).toLocaleString("es-Ar")}
                            </td>

                            <td className="text-nowrap">{product.stock}</td>

                            <td className="text-end text-nowrap">
                                <div className="d-inline-flex gap-2">
                                    <Button
                                        type="button"
                                        variant="outline-success"
                                        size="sm"
                                        aria-label={`Editar ${product.name}`}
                                        onClick={() => handleEdit(product)}
                                    >
                                        <FaEdit />
                                    </Button>

                                    <Button
                                        type="button"
                                        variant="outline-danger"
                                        size="sm"
                                        aria-label={`Eliminar ${product.name}`}
                                        onClick={() => handleDelete(product.id)}
                                    >
                                        <FaTrash />
                                    </Button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </Table>
        </div>
    )
}

export default ProductListManagement;
