import { Card } from "react-bootstrap";
import {ListGroup} from "react-bootstrap";

const ProductCard = ({ info }) => {
    return (
        <div>
            {info.timesSubmitted.map((item, index) => (
                <Card key={index} style={{ width: '18rem' }}>
                    <Card.Body>
                        <Card.Title>Product Card</Card.Title>
                    </Card.Body>
                    <ListGroup className="list-group-flush">
                        {Object.entries(info.formik.values).map(([key, value]) => (
                            <li key={key}>{key}: {value}</li>
                        ))}
                    </ListGroup>
                    <Card.Body>
                        <Card.Link href="#"></Card.Link>
                        <Card.Link href="#">Another Link</Card.Link>
                    </Card.Body>
                </Card>
            ))}
        </div>
    );
};

export default ProductCard;