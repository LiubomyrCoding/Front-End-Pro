import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchDataId} from "../../api/usersApi.js";
import { Button, ListGroup } from "react-bootstrap";
import { useNavigate } from "react-router";

const UserDetailsPage = () => {
    const navigate = useNavigate();
    const {id} = useParams()
    const [user, setUser] = useState(null);

    useEffect(() => {
            fetchDataId(id, setUser)
    }, [id])

    const renderUserData = () => {
        const { address, company, ...userData} = user

        return (
            <>
                {
                    Object.keys(userData).map(key => (
                        <ListGroup.Item key={key}>
                            <b>{key}: </b>
                            {userData[key]}
                        </ListGroup.Item>
                    ))
                }
                    <ListGroup.Item>
                        <b>Company Name: </b>{company.name}
                    </ListGroup.Item>

                    <ListGroup.Item>
                        <b>City: </b>{address.city}
                    </ListGroup.Item>

                    <ListGroup.Item>
                        <b>Street: </b>{address.street}
                    </ListGroup.Item>
            </>
        )
    }

    return (
        <div>
            <ListGroup>
                {user ? renderUserData() : null}
            </ListGroup>

            <Button onClick={() => navigate('/users')} variant='danger'>Back</Button>
        </div>
    );
};

export default UserDetailsPage;