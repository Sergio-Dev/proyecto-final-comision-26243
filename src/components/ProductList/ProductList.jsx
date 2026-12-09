import { Row, Col } from "react-bootstrap"
import ProductCard from "../ProductCard/ProductCard"

function ProductList( {products} ){
    return(
        <Row xs={1} sm={2} md={3} lg={4} className="g-4">
            {
                products.map( (product)=>(
                    <Col key={product.id}>
                        <ProductCard {...product}/>
                    </Col>   
                ))
            }
        </Row>
    )
}

export default ProductList
