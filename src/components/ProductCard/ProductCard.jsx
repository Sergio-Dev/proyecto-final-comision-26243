import Card  from "react-bootstrap/Card";
import Button from 'react-bootstrap/Button';
import ButtonGroup from "react-bootstrap/ButtonGroup";
import { FaStar } from "react-icons/fa";
import { FaRegStar } from "react-icons/fa";
import { FaMinus } from "react-icons/fa";
import { FaPlus } from "react-icons/fa";
import { BiSolidCartAdd } from "react-icons/bi";

import { Link } from 'react-router-dom'
import styles from './ProductCard.module.css'
import { useState } from 'react'
import { useCart } from '../../context/CartContext'

function ProductCard({id, imgUrl, name, price, stock}){

    const [counter, setCounter] = useState(0)
    const [isFavorite, setIsFavorite] = useState(false)

    const {addToCart, getCurrentQuantity} = useCart()
    const currentQuantity = getCurrentQuantity(id)

    const increment = ()=>{
        if (counter < stock) {
		    setCounter(counter + 1)
        }
    }

    const decrement =()=>{
        if(counter > 0){
            setCounter(counter - 1)
        }
    }
    
    const toggleFavorite = ()=>{
        setIsFavorite(!isFavorite)
    }

    const handleAddToCart = ()=>{
        addToCart(
            {id, imgUrl, name, price, stock},
            counter
        )
        alert(`Agregaste ${counter} unidades de ${name} al carrito` )
    }

    return(
        <Card className={`h-100 d-flex flex-column position-relative ${styles.card}`}>
                <span
                    onClick={toggleFavorite} 
                    className={styles.fovoriteContainer} 
                >
                    {isFavorite ? 
                        <FaStar className='fs-2'/> : 
                        <FaRegStar className='fs-2' />
                    }
                </span>

                <div className={styles.imgContainer}>
                    <Card.Img
                        variant='top' 
                        src={imgUrl} 
                        alt={name} 
                        className={styles.imgCard}
                    />
                </div>

                <Card.Body className={`d-flex flex-column ${styles.contentCard}`}>
                    <Card.Title as="h4" className={`text-success ${styles.nameCard}`}>
                        {name}
                    </Card.Title>

                    <span className='mb-2'>
                        <small className="text-secondary">Stock: {stock}</small>
                    </span>

                    <div className='mt-auto'>
                        <p className={`text-success ${styles.priceCard}`}>
                            ${price.toLocaleString("es-Ar")}
                        </p>

                        <div className={styles.buttonsContainer}> 
                            <ButtonGroup className={`mb-2 ${styles.buttonsCounterContainer}`}>
                                <Button
                                    type='button'
                                    variant='success'
                                    size='sm'
                                    className={styles.buttonCountDecrement}
                                    onClick={decrement}
                                    disabled={counter === 0}
                                >
                                    <FaMinus />
                                </Button>

                                <span className={`text-secondary d-flex align-items-center justify-content-center px-3 fw-semibold border-top border-bottom border-success-subtle flex-grow-1 ${styles.counterNumber}`}>
                                    {counter}
                                </span>

                                <Button
                                    type='button'
                                    variant='success'
                                    size='sm'
                                    className={styles.buttonCountIncrement}
                                    onClick={increment}
                                    disabled={counter >= stock}
                                >
                                    <FaPlus />
                                </Button>
                            </ButtonGroup>

                            <div className='d-flex align-items-stretch gap-1 m-'>
                                <Link 
                                    to={`/productos/${id}`}
                                    className={`btn btn-outline-success d-flex align-items-center justify-content-center ${styles.detailBtn}`}
                                >
                                    Ver mas
                                </Link>

                                <Button
                                    type='button'
                                    variant="success"
                                    size='sm'
                                    disabled={counter===0}
                                    onClick={handleAddToCart}
                                    className={`flex-grow-1 d-flex align-items-center justify-content-center gap-1 ${styles.buyBtn}`}
                                >   
                                  <BiSolidCartAdd className=""/>  Comprar
                                </Button>
                            </div>

                            <div className={`d-flex align-items-center ${styles.cartStatusWrapper}`}>
                                {
                                    currentQuantity>0 && (
                                        <small className={`fw-normal text-secondary${styles.cartStatusText}`}>
                                            En carrito: {currentQuantity}
                                        </small>
                                    )
                                }
                            </div>
                        </div>
                    </div>
                </Card.Body>
        </Card>
    )
}

export default ProductCard
