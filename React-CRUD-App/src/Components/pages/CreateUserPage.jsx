import React from 'react';
import {Alert, Button, Form} from 'react-bootstrap'
import PropTypes from "prop-types";

const CreateUserPage = ({ details }) => {

    return (
        <div>
            <h1 className='createUserTitle'>Create User</h1>
                <div className='formContainer'>
                    <Form className="form" onSubmit={details.handleSubmit}>

                        <Form.Group className="mb-3">
                            <Form.Label column='sm'>Name:</Form.Label>
                            <Form.Control
                                type='text'
                                name='name'
                                placeholder='Name'
                                value={details.values.name}
                                onChange={details.handleChange}
                                onBlur={details.handleBlur}
                            />

                            {details.touched.name && details.errors.name && (
                                <Alert className='validation-error' variant='danger'>
                                    {details.errors.name}
                                </Alert>
                            )}
                        </Form.Group>

                        <Form.Group className="mb-3">
                            <Form.Label column='sm'>Username:</Form.Label>
                            <Form.Control
                                type='text'
                                name='username'
                                placeholder='Username'
                                value={details.values.username}
                                onChange={details.handleChange}
                                onBlur={details.handleBlur}
                            />
                            {details.touched.username && details.errors.username && (
                                <Alert className='validation-error' variant='danger'>
                                    {details.errors.username}
                                </Alert>
                            )}
                        </Form.Group>

                        <Form.Group className="mb-3">
                            <Form.Label column='sm'>Email:</Form.Label>
                            <Form.Control
                                type='text'
                                name='email'
                                placeholder='Email'
                                value={details.values.email}
                                onChange={details.handleChange}
                                onBlur={details.handleBlur}
                            />
                            {details.touched.email && details.errors.email && (
                                <Alert className='validation-error' variant='danger'>
                                    {details.errors.email}
                                </Alert>
                            )}
                        </Form.Group>

                        <Form.Group className="mb-3">
                            <Form.Label column='sm'>Phone #:</Form.Label>
                            <Form.Control
                                type='tel'
                                name='phone'
                                placeholder='Phone #'
                                value={details.values.phone}
                                onChange={details.handleChange}
                                onBlur={details.handleBlur}
                            />
                            {details.touched.phone && details.errors.phone && (
                                <Alert className='validation-error' variant='danger'>
                                    {details.errors.phone}
                                </Alert>
                            )}
                        </Form.Group>

                        <Form.Group className="mb-3">
                            <Form.Label column='sm'>Website:</Form.Label>
                            <Form.Control
                                type='text'
                                name='website'
                                placeholder='Website'
                                value={details.values.website}
                                onChange={details.handleChange}
                                onBlur={details.handleBlur}
                            />
                            {details.touched.website && details.errors.website && (
                                <Alert className='validation-error' variant='danger'>
                                    {details.errors.website}
                                </Alert>
                            )}
                        </Form.Group>

                        <Form.Group className="mb-3">
                            <Form.Label column='sm'>City:</Form.Label>
                            <Form.Control
                                type='text'
                                name='city'
                                placeholder='City'
                                value={details.values.city}
                                onChange={details.handleChange}
                                onBlur={details.handleBlur}
                            />
                            {details.touched.city && details.errors.city && (
                                <Alert className='validation-error' variant='danger'>
                                    {details.errors.city}
                                </Alert>
                            )}
                        </Form.Group>

                        <Form.Group className="mb-3">
                            <Form.Label column='sm'>Street:</Form.Label>
                            <Form.Control
                                type='text'
                                name='street'
                                placeholder='Street'
                                value={details.values.street}
                                onChange={details.handleChange}
                                onBlur={details.handleBlur}
                            />
                            {details.touched.street && details.errors.street && (
                                <Alert className='validation-error' variant='danger'>
                                    {details.errors.street}
                                </Alert>
                            )}
                        </Form.Group>

                        <Form.Group className="mb-3">
                            <Form.Label column='sm'>Company Name:</Form.Label>
                            <Form.Control
                                type='text'
                                name='companyName'
                                placeholder='Company Name'
                                value={details.values.companyName}
                                onChange={details.handleChange}
                                onBlur={details.handleBlur}
                            />
                            {details.touched.companyName && details.errors.companyName && (
                                <Alert className='validation-error' variant='danger'>
                                    {details.errors.companyName}
                                </Alert>
                            )}
                        </Form.Group>

                        <Button variant='danger' type='submit'>Create</Button>
                    </Form>
                </div>
        </div>
    );
};

CreateUserPage.propTypes = {
    details: PropTypes.shape({
        values: PropTypes.exact({
            name: PropTypes.string,
            username: PropTypes.string,
            email: PropTypes.string,
            phone: PropTypes.number,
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
    })
}

export default CreateUserPage;