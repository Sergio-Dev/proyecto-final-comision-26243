import Button from "react-bootstrap/Button"
import Table from "react-bootstrap/Table"

import { FaTrash } from "react-icons/fa";
import styles from "./CouponListManagement.module.css"

function CouponListManagement({ coupons, handleDelete }) {
    return (
        <div className={styles.tableWrapper}>
            <Table striped hover responsive className={`align-middle mb-0 ${styles.table}`}>
                <thead>
                    <tr>
                        <th>ID Cupon</th>
                        <th className="d-none d-md-table-cell">Codigo del cupon</th>
                        <th>Descuento del cupon</th>
                        <th className="text-end">Acciones</th>
                    </tr>
                </thead>

                <tbody>
                    {coupons.map((coupon) => (
                        <tr key={coupon.id}>
                            <td className="fw-semibold">{coupon.id}</td>

                            <td className={`d-none d-md-table-cell text-secondary ${styles.detailsCell}`}>
                                {coupon.coupon}
                            </td>

                            <td className="text-nowrap">{coupon.couponDiscount}</td>

                            <td className="text-end text-nowrap">
                                <div className="d-inline-flex gap-2">
                                    <Button
                                        type="button"
                                        variant="outline-danger"
                                        size="sm"
                                        aria-label={`Eliminar ${coupon.coupon}`}
                                        onClick={() => handleDelete(coupon.id)}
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

export default CouponListManagement
