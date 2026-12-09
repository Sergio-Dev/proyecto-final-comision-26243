import Button from "react-bootstrap/Button"
import Form from "react-bootstrap/Form"
import Container from "react-bootstrap/Container"
import Row from "react-bootstrap/Row"
import Col from "react-bootstrap/Col"
import Spinner from "react-bootstrap/Spinner"

import { useState } from "react"
import { getAuth, signInWithEmailAndPassword } from "firebase/auth"
import { useNavigate, Navigate } from "react-router-dom"
import { useAuth } from "../../context/AuthContext"

function Login() {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const {user, loading} = useAuth()

    const auth = getAuth()
    const navigate = useNavigate()

    if(loading){
        return(
            <Container className="my-5 d-flex justify-content-center">
                <Spinner animation="border" role="status">
                    <span className="visually-hidden">Verificando Sesion</span>
                </Spinner>
            </Container>
        )
    }

    if(user){
        const destino = user.rol === "admin" ? "/gestion" : "/"
        return <Navigate to={destino} replace />
    }

    const handleLogin = (e) => {
        e.preventDefault()

        signInWithEmailAndPassword(auth, email, password)
            .then((userCredencial) => {
                const user = userCredencial.user

                console.log("Usuario Logueado: ", user)
                navigate("/gestion")
            })
            .catch((error) => {
                console.log("Error en el login:", error.code)
                alert("No se pudo iniciar sesion")
                navigate("/login")
            })
    }

    return (
        <Container className="my-5 " >
            <Row as={"h3"} className="justify-content-center text-success">
                Iniciar Sesion
            </Row>
            <Row className="justify-content-center">
                <Col xs={12} sm={10} md={8} lg={6}>
                    <Form onSubmit={handleLogin} className="shadow-sm p-5 rounded">
                        <Form.Group className="mb-3" controlId="formBasicEmail">
                            <Form.Label>Correo Electronico:</Form.Label>
                            <Form.Control
                                type="email"
                                placeholder="micorreo@gmail.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </Form.Group>

                        <Form.Group className="mb-3" controlId="formBasicPassword">
                            <Form.Label>Contraseña:</Form.Label>
                            <Form.Control
                                type="password"
                                placeholder="●●●●●●●●"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </Form.Group>

                        <Button variant="success" type="submit" className="w-100">
                            Iniciar Sesion
                        </Button>
                    </Form>
                </Col>
            </Row>
        </Container>
    )
}

export default Login
