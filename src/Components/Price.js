import { Button } from "react-bootstrap"
import product from "../product"

const Price=()=>{
    return(
        <Button variant="primary">{product.price} $</Button>
    )
}

export default Price