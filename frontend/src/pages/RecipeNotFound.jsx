import { Link } from "react-router-dom"
export default function NotFound() {
    return (
        <div className="container d-flex justify-content-center">
            <div className="row ">
                <div className="d-flex flex-column justify-content-around align-items-center mt-5 h-100">
                    <h1>Ricetta non Trovata...</h1>
                    <p>ci dispiace, non siamo riusciti a trovare la tua ricetta</p>
                    <Link to="/boxes"><button className="btn btn-outline-warning">torna alle nostre box</button></Link>
                </div>
            </div>
        </div>


    )
}