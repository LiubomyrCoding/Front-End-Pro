import AppRoutes from './Components/routes/AppRoutes.jsx';
import 'bootstrap/dist/css/bootstrap.min.css';
import './Components/userManger.css'
import { useFormik } from "formik";
import validation from "./Components/validation/userSchema.js";
import AppNavbar from "./Components/AppNavbar.jsx";
import { postData } from "./api/usersApi.js";

const App = () => {

    const formik = useFormik({
        initialValues: {
            name: '',
            username: '',
            email: '',
            phone: '',
            website: '',
            city: '',
            street: '',
            companyName: ''
        },
        validationSchema: validation,
        onSubmit: values => {
            postData(values);
        }
    });

    return (
       <>
           <AppNavbar />
           <AppRoutes info={formik} />
       </>
    );
};

export default App;