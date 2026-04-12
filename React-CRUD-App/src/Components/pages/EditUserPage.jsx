import { Alert, Button, Form } from "react-bootstrap";
import { useParams } from "react-router-dom";
import PropTypes from "prop-types";
import { useEffect, useState } from "react";
import { fetchDataId, fetchPutData } from "../../api/usersApi.js";

const EditUserPage = ({ cha }) => {
    const {id} = useParams();

    const [post, setPost] = useState(null);

    useEffect(() => {
        fetchDataId(id, setPost)
    },[id])


    useEffect(() => {
        if (post) {
            cha.setValues({
                name: post.name || '',
                username: post.username || '',
                email: post.email || '',
                phone: post.phone || '',
                website: post.website || '',
                city: post.address?.city || '',
                street: post.address?.street || '',
                companyName: post.company?.name || ''
            });
        }
    }, [post]);

    return (
            <div>
                <h1 className='createUserTitle'>Edit User #{id}</h1>
                    <div className='formContainer'>
                        <Form className="form" onSubmit={cha.handleSubmit} >

                            <Form.Group className="mb-3">
                                <Form.Label column='sm'>Name:</Form.Label>
                                <Form.Control
                                    type='text'
                                    name='name'
                                    placeholder='Name'
                                    value={cha.values.name}
                                    onChange={cha.handleChange}
                                    onBlur={cha.handleBlur}
                                />
                                {cha.touched.name && cha.errors.name && (
                                    <Alert className='validation-error' variant='danger'>
                                        {cha.errors.name}
                                    </Alert>
                                )
                                }
                            </Form.Group>

                            <Form.Group className="mb-3">
                                <Form.Label column='sm'>Username:</Form.Label>
                                <Form.Control
                                    type='text'
                                    name='username'
                                    placeholder='Username'
                                    value={cha.values.username}
                                    onChange={cha.handleChange}
                                    onBlur={cha.handleBlur}
                                />
                                {cha.touched.name && cha.errors.username && (
                                    <Alert className='validation-error' variant='danger'>
                                        {cha.errors.username}
                                    </Alert>
                                )}
                            </Form.Group>

                            <Form.Group className="mb-3">
                                <Form.Label column='sm'>Email:</Form.Label>
                                <Form.Control
                                    type='text'
                                    name='email'
                                    placeholder='Email'
                                    value={cha.values.email}
                                    onChange={cha.handleChange}
                                    onBlur={cha.handleBlur}
                                />
                                {cha.touched.name && cha.errors.email && (
                                    <Alert className='validation-error' variant='danger'>
                                        {cha.errors.email}
                                    </Alert>
                                )}
                            </Form.Group>

                            <Form.Group className="mb-3">
                                <Form.Label column='sm'>Phone #:</Form.Label>
                                <Form.Control
                                    type='tel'
                                    name='phone'
                                    placeholder='Phone #'
                                    value={cha.values.phone}
                                    onChange={cha.handleChange}
                                    onBlur={cha.handleBlur}
                                />
                                {cha.touched.name && cha.errors.phone && (
                                    <Alert className='validation-error' variant='danger'>
                                        {cha.errors.phone}
                                    </Alert>
                                )}
                            </Form.Group>

                            <Form.Group className="mb-3">
                                <Form.Label column='sm'>Website:</Form.Label>
                                <Form.Control
                                    type='text'
                                    name='website'
                                    placeholder='Website'
                                    value={cha.values.website}
                                    onChange={cha.handleChange}
                                    onBlur={cha.handleBlur}
                                />
                                {cha.touched.name && cha.errors.website && (
                                    <Alert className='validation-error' variant='danger'>
                                        {cha.errors.website}
                                    </Alert>
                                )}
                            </Form.Group>

                            <Form.Group className="mb-3">
                                <Form.Label column='sm'>City:</Form.Label>
                                <Form.Control
                                    type='text'
                                    name='city'
                                    placeholder='City'
                                    value={cha.values.city}
                                    onChange={cha.handleChange}
                                    onBlur={cha.handleBlur}
                                />
                                {cha.touched.name && cha.errors.city && (
                                    <Alert className='validation-error' variant='danger'>
                                        {cha.errors.city}
                                    </Alert>
                                )}
                            </Form.Group>

                            <Form.Group className="mb-3">
                                <Form.Label column='sm'>Street:</Form.Label>
                                <Form.Control
                                    type='text'
                                    name='street'
                                    placeholder='Street'
                                    value={cha.values.street}
                                    onChange={cha.handleChange}
                                    onBlur={cha.handleBlur}
                                />
                                {cha.touched.name && cha.errors.street && (
                                    <Alert className='validation-error' variant='danger'>
                                        {cha.errors.street}
                                    </Alert>
                                )}
                            </Form.Group>

                            <Form.Group className="mb-3">
                                <Form.Label column='sm'>Company Name:</Form.Label>
                                <Form.Control
                                    type='text'
                                    name='companyName'
                                    placeholder='Company Name'
                                    value={cha.values.companyName}
                                    onChange={cha.handleChange}
                                    onBlur={cha.handleBlur}
                                />
                                {cha.touched.name && cha.errors.companyName && (
                                    <Alert className='validation-error' variant='danger'>
                                        {cha.errors.companyName}
                                    </Alert>
                                )}
                            </Form.Group>

                            <Button variant='danger' type='submit' onClick={() => fetchPutData(id, setPost)}>Edit</Button>
                        </Form>
                    </div>
            </div>
    );
};

EditUserPage.propTypes = {
    cha: PropTypes.shape({
       values: PropTypes.exact({
           name: PropTypes.string,
           username: PropTypes.string,
           email: PropTypes.string,
           phone: PropTypes.string,
           website: PropTypes.string,
           city: PropTypes.string,
           street: PropTypes.string,
           companyName: PropTypes.string,
       }),
        errors: PropTypes.object,
        touched: PropTypes.object,
        handleChange: PropTypes.func,
        handleSubmit: PropTypes.func,
        handleBlur: PropTypes.func,
        setValues: PropTypes.func,
    })
}

export default EditUserPage;