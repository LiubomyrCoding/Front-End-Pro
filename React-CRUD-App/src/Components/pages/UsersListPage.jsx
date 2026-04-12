import { useEffect, useState } from 'react';
import { Button, Card } from "react-bootstrap";
import { fetchedData } from "../../api/usersApi.js";
import { useNavigate } from "react-router";
import { useParams } from "react-router-dom";
import { deleteData } from "../../api/usersApi.js";
import Loader from "../Loader.jsx";

const UsersListPage = () => {
    const {id} = useParams();
    const navigate = useNavigate();
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect( ()=> {
        const getUsers = async () => {
            setLoading(true);
            try {
                let users = await fetchedData()
                setUsers(users);
            }
            finally {
                setLoading(false);
            }
        }
        getUsers();
    }, [])

    return (
        <div className="usersListPage">
            {users.map((user, index) => (
                    <Card key={index} style={{ width: '18rem' }}>
                        <Card.Body>
                            <Card.Title>User Info:</Card.Title>
                                <div>Name: <b><u>{user.name}</u></b></div>
                                <div>Email: <b><u>{user.email}</u></b></div>
                                <div>Phone #: <b><u>{user.phone}</u></b></div>
                                <div>Website: <b><u>{user.website}</u></b></div>
                            <Button onClick={() => navigate(`/user/${user.id}/edit`)} variant="success">Edit</Button>
                            <Button onClick={() => deleteData(user.id)} variant="danger">Delete</Button>
                            <Button onClick={() => navigate(`/user/${user.id}`)} variant='primary'>View</Button>
                        </Card.Body>
                    </Card>
            ))}
            {loading ? <Loader /> : null}
        </div>
    );
};

export default UsersListPage;