import { useEffect, useState } from "react"
import ProductList from "../ProductList/ProductList"
import styles from './ProductListContainer.module.css'

import { Container } from "react-bootstrap"
import Spinner from "react-bootstrap/Spinner"

import { readProducts, readOnSaleProducts } from "../../services/productsServices"

function ProductListContainer({message, isOnSale=false}){
    const [products, setProducts] = useState([])
    const [error, setError] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const selectReadProducts = isOnSale ? readOnSaleProducts : readProducts

        selectReadProducts()
            .then((data)=>{
                setProducts(data)
            })
            .catch((error) => {
                setError(error.message);
            })
            .finally(() => {
                setLoading(false);
            });
    }, [isOnSale]);

    if (loading) {
        return (
            <Container className="my-5 d-flex justify-content-center">
                <Spinner animation="border" role="status">
                    <span className="visually-hidden">Cargando productos</span>
                </Spinner>
            </Container>
        )
    }

    if (error) {
        return <p>Error: {error}</p>;
    }

    return(
        <Container className="py-4">
            <h2 className={`text-success my-0 ${styles.productsTitle}`}>{message}</h2>
            <p className={`lead fst-italic ${styles.productsText}`}>Descubrí los diseños destacados y las prendas más elegidas por nuestros clientes.</p>
            <div className={styles.ProductListContainer}>
                <ProductList products={products} />
            </div>
        </Container>
    )
}

export default ProductListContainer
