import Spinner from "react-bootstrap/Spinner";
import { useAuth } from "../../context/AuthContext";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({
    children,
    rolesPermitidos = []
}) => {

    const { user, loading } = useAuth();

    if(loading) {
        return (
            <>
                <Spinner animation="border" role="status">
                    <span className="visually-hidden">Verificando Sesion...</span>
                </Spinner>

            </>
        )
    }

    if(!user){
        return(
            <Navigate to={"/login"} replace/>
        )
    }

    if(
        rolesPermitidos.length > 0 &&
        !rolesPermitidos.includes(user.rol)
    ){
        return(
            <Navigate to={"/login"} replace />
        )
    }

    return children
};

export default ProtectedRoute
