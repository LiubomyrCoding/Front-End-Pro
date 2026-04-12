import CreateUserPage from "../pages/CreateUserPage.jsx";
import EditUserPage from "../pages/EditUserPage.jsx";
import UserDetailsPage from "../pages/UserDetailsPage.jsx";
import UsersListPage from "../pages/UsersListPage.jsx";
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

const AppRoutes = ({ info }) => {
    return (
        <div>
            <Router>
                    <Routes>
                        <Route path="/" element={<UsersListPage />} />
                        <Route path="/user/create" element={<CreateUserPage details={info} />} />
                        <Route path="/user/:id/edit" element={<EditUserPage cha={info}/>} />
                        <Route path="/user/:id" element={<UserDetailsPage />} />
                        <Route path="/users" element={<UsersListPage />} />
                    </Routes>
            </Router>
        </div>
    );
};

export default AppRoutes;