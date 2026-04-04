import * as Yup from "yup";

const validation = Yup.object({
    productName: Yup.string()
        .min(3, 'обов’язкова, мінімум 3 символи')
        .required('обов’язкова'),
    description: Yup.string()
        .min(10, 'обов’язковий, мінімум 10 символів')
        .required('обов’язкова'),
    price: Yup.number()
        .min(1, 'обов’язкова, число більше 0')
        .required('обов’язкова'),
    discountPrice: Yup.number()
        .max(100, 'не може бути більшою за звичайну ціну'),  //Needs a Fix on the "details.price"
    category: Yup.string()
        .required('обов’язкова'),
    brand: Yup.string()
        .required('обов’язкова'),
    link: Yup.string()
        .required('обов’язковий'),
    stock: Yup.number()
        .min(0, 'число, не менше 0'),
    url: Yup.string()
        .required('має бути валідним посиланням'),
});

export default validation;