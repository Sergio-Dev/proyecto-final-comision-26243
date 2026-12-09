import Container from "react-bootstrap/Container"
import Spinner from "react-bootstrap/Spinner"
import { useEffect, useState } from "react"
import TeamList from "../TeamList/TeamList"
import styles from './TeamContainer.module.css'
import { readTeamMembers } from "../../../services/teamServices"

function TeamContainer({message}){
    const [team, setTeam] = useState([])
    const [error, setError] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetch('/data/team.json')
            readTeamMembers()
            .then((data) => {
                setTeam(data);
            })
            .catch((error) => {
                setError(error.message);
            })
            .finally(() => {
                setLoading(false);
            });
    }, []);

    if (loading) {
        return (
            <Container className="my-5 d-flex justify-content-center">
                <Spinner animation="border" role="status">
                    <span className="visually-hidden">Cargando equipo</span>
                </Spinner>
            </Container>
        )
    }

    if (error) {
        return <Container className="py-4"><p>Error Team: {error}</p></Container> 
    }

    return(
        <Container className="py-4">
            <h2 className="text-success">{message}</h2>
            <div className={styles.teamContainer}>
                <TeamList team={team} />
            </div>
        </Container>
    )
}

export default TeamContainer
