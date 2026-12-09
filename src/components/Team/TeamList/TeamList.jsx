import Row from "react-bootstrap/Row"
import Col from "react-bootstrap/Col"
import ItemTeam from "../ItemTeam/ItemTeam"

function TeamList({team}){
    return(
        <Row xs={1} sm={2} md={3} lg={4} className="g-4 justify-content-center">
            {
                team.map( (member)=>(
                    <Col key={member.id} >
                        <ItemTeam {...member}/>
                    </Col>
                ) )
            }
        </Row>
    )
}

export default TeamList
