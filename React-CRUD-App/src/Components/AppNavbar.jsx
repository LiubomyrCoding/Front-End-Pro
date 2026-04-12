import React from 'react';
import {Container, Nav, Navbar, NavDropdown} from "react-bootstrap";

const AppNavbar = () => {
    return (
        <div>
            <Navbar expand="lg" className="navbar-container">
                <Container>
                    <Navbar.Brand>User Manager App</Navbar.Brand>
                    <Navbar.Toggle aria-controls="basic-navbar-nav" />
                    <Navbar.Collapse id="basic-navbar-nav">
                        <Nav className="me-auto">
                            <Nav.Link href="/users">Users</Nav.Link>
                            <Nav.Link href="/user/create">Create</Nav.Link>
                        </Nav>
                    </Navbar.Collapse>
                </Container>
            </Navbar>
        </div>
    );
};

export default AppNavbar;