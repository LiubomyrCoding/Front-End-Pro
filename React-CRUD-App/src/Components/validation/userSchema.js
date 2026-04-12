import * as Yup from "yup";

const validation = Yup.object({
    name: Yup.string()
        .min(2, 'обов’язкова, мінімум 2 символи')
        .required('обов’язкове поле'),
    username: Yup.string()
        .required('обов’язкове поле'),
    email: Yup.string()
        .min(1, 'валідний email')
        .required('обов’язкове поле'),
    phone: Yup.number()
        .required( 'обов’язкове поле'),
    website: Yup.string()
        .required('обов’язкове поле'),
    city: Yup.string()
        .required('обов’язкове поле'),
    street: Yup.string()
        .required('обов’язкове поле'),
    companyName: Yup.string()
        .required('обов’язкове поле'),
});

export default validation;