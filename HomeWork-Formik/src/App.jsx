import FormField from "./Components/FormField";
import ProductCard from "./Components/ProductCard";
import { useFormik } from "formik";
import validation from "./Components/FormField/validation.js";
import { useState } from "react";

function App() {
    const [timesSubmitted, setTimesSubmitted] = useState([]);

    const formik = useFormik({
        initialValues: {
            productName: '',
            description: '',
            price: '',
            discountPrice: '',
            category: '',
            brand: '',
            link: '',
            stock: '',
            url: '',
            extraInfo: '',
            activeNonActive: false,
            productInStock: false,
            showInMain: false
        },
        validationSchema: validation,
        onSubmit: (values) => {
            setTimesSubmitted(prev => [...prev, values]);
        }
    })

  return (
    <>
      <FormField details={formik} />
      <ProductCard info={{formik, timesSubmitted}} />
    </>
  )
}

export default App
