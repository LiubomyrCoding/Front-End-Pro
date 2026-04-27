import { Alert, Form } from 'react-bootstrap'
import Button from 'react-bootstrap/Button';
import PropTypes from 'prop-types';

const FormField = ({ details }) => {
    return (
         <div>
            <Form onSubmit={details.handleSubmit} >
                    <h1>Online-Market</h1>

                    <Form.Group className="mb-3">
                        <Form.Label column='sm'>Назва товару</Form.Label>
                        <Form.Control
                            type='text'
                            name='productName'
                            placeholder='Назва товару'
                            onChange={details.handleChange}
                            value={details.values.productName}
                            onBlur={details.handleBlur} />

                        {details.touched.productName && details.errors.productName && (
                            <Alert variant='danger'>
                                 {details.errors.productName}
                            </Alert>
                        )}
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label column='sm'>Опис товару</Form.Label>
                        <Form.Control
                            type='text'
                            name='description'
                            placeholder='Опис товару'
                            onChange={details.handleChange}
                            value={details.values.description}
                            onBlur={details.handleBlur} />

                        {details.touched.description && details.errors.description && (
                            <Alert variant='danger'>
                                {details.errors.description}
                            </Alert>
                        )}
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label column='sm'>Ціна</Form.Label>
                        <Form.Control
                            type='number'
                            name='price'
                            placeholder='Ціна'
                            onChange={details.handleChange}
                            value={details.values.price}
                            onBlur={details.handleBlur}
                        />

                        {details.touched.price && details.errors.price && (
                            <Alert variant='danger'>
                                {details.errors.price}
                            </Alert>
                        )}
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label column='sm'>Ціна зі знижкою</Form.Label>
                        <Form.Control
                            type='number'
                            name='discountPrice'
                            placeholder='Ціна зі знижкою'
                            onChange={details.handleChange}
                            value={details.values.discountPrice}
                            onBlur={details.handleBlur} />

                        {details.touched.discountPrice && details.errors.discountPrice && (
                            <Alert variant='danger'>
                                {details.errors.discountPrice}
                            </Alert>
                        )}
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label column='sm'>Категорія</Form.Label>
                        <Form.Control
                            type='text'
                            name='category'
                            placeholder='Категорія'
                            onChange={details.handleChange}
                            value={details.values.category}
                            onBlur={details.handleBlur} />

                        {details.touched.category && details.errors.category && (
                            <Alert variant='danger'>
                                {details.errors.category}
                            </Alert>
                        )}
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label column='sm'>Бренд</Form.Label>
                        <Form.Control
                            type='text'
                            name='brand'
                            placeholder='Бренд'
                            onChange={details.handleChange}
                            value={details.values.brand}
                            onBlur={details.handleBlur} />

                        {details.touched.brand && details.errors.brand && (
                            <Alert variant='danger'>
                                {details.errors.brand}
                            </Alert>

                        )}
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label column='sm'>SKU / артикул</Form.Label>
                        <Form.Control
                            type='text'
                            name='link'
                            placeholder='SKU / артикул'
                            onChange={details.handleChange}
                            value={details.values.link}
                            onBlur={details.handleBlur} />

                        {details.touched.link && details.errors.link && (
                            <Alert variant='danger'>
                                {details.errors.link}
                            </Alert>
                        )}
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label column='sm'>Кількість на складі</Form.Label>
                        <Form.Control
                            type='number'
                            name='stock'
                            placeholder='Кількість на складі'
                            onChange={details.handleChange}
                            value={details.values.stock}
                            onBlur={details.handleBlur} />

                        {details.touched.stock && details.errors.stock && (
                            <Alert variant='danger'>
                                {details.errors.stock}
                            </Alert>
                        )}
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label column='sm'>URL головного зображення</Form.Label>
                        <Form.Control
                            type="text"
                            name='url'
                            placeholder='URL головного зображення'
                            onChange={details.handleChange}
                            value={details.values.url}
                            onBlur={details.handleBlur} />

                        {details.touched.url && details.errors.url && (
                            <Alert variant='danger'>
                                {details.errors.url}
                            </Alert>
                        )}
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label column='sm'>Додаткові Info</Form.Label>
                        <Form.Control
                            type="Text"
                            name='extraInfo'
                            placeholder='Додаткові Info'
                            onChange={details.handleChange}
                            value={details.values.extraInfo}
                            onBlur={details.handleBlur} />

                        {details.touched.extraInfo && details.errors.extraInfo && (
                            <Alert variant='danger'>
                                {details.errors.extraInfo}
                            </Alert>
                        )}
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label column='sm'>Активний / неактивний товар</Form.Label>
                        <Form.Check
                            type="checkbox"
                            name='activeNonActive'
                            onChange={details.handleChange}
                            checked={details.values.activeNonActive}
                            onBlur={details.handleBlur} />

                        {details.touched.activeNonActive && details.errors.activeNonActive && (
                            <Alert variant='danger'>
                                {details.errors.activeNonActive}
                            </Alert>
                        )}
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label column='sm'>Товар у наявності</Form.Label>
                        <Form.Check
                            type="checkbox"
                            name="productInStock"
                            onChange={details.handleChange}
                            checked={details.values.productInStock}
                            onBlur={details.handleBlur} />

                        {details.touched.productInStock && details.errors.productInStock && (
                            <Alert variant='danger'>
                                 {details.errors.productInStock}
                            </Alert>
                        )}
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label column='sm'>Показувати на головній</Form.Label>
                        <Form.Check
                            type='checkbox'
                            name='showInMain'
                            onChange={details.handleChange}
                            checked={details.values.showInMain}
                            onBlur={details.handleBlur} />

                        {details.touched.showInMain && details.errors.showInMain && (
                            <Alert variant='danger'>
                                {details.errors.showInMain}
                            </Alert>
                        )}
                    </Form.Group>

                    <Button type='submit'>Submit</Button>
                    <Button onClick={() => details.resetForm()} variant='danger'>Clear</Button>
                  <div>
                </div>
            </Form>
        </div>
    );
};

FormField.propTypes = {
    details: PropTypes.exact( {
        productName: PropTypes.string,
        description: PropTypes.string,
        price: PropTypes.number,
        category: PropTypes.string,
        brand: PropTypes.string,
        link: PropTypes.string,
        stock: PropTypes.number,
        extraInfo: PropTypes.string,
        activeNonActive: PropTypes.bool,
        productInStock: PropTypes.bool,
        showInMain: PropTypes.bool,
    }),
}

export default FormField;