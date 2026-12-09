import Card from "react-bootstrap/Card"
import styles from './ItemTeam.module.css'

function ItemTeam({name, rol, urlLinkedin, urlImg }){

    return(
        <Card className={`h-100 text-center  ${styles.itemMember}`}>
            <div className={styles.imgWrapper}>
                <Card.Img 
                    variant="top"
                    src={urlImg}
                    alt={name}
                    className={styles.memberImg}
                />
            </div>

            <Card.Body className="d-flex flex-column px-0">
                <Card.Title as="h3" className={`h5 mb-1 text-success ${styles.memberName}`}>
                    {name}
                </Card.Title>

                <p className={`fst-italic text-secondary small mb-2 ${styles.memberRole}`}>
                    {rol}
                </p>

                <a className={`mt-auto small text-decoration-none text-break text-muted ${styles.memberEmail}`}>
                   {urlLinkedin} 
                </a>
            </Card.Body>
        </Card>
    )
}

export default ItemTeam
