import { Link } from "react-router-dom"
export default function NotFound() {
    return (
        <>
            <div className="container d-flex justify-content-center">
                <div className="row ">
                    <div className="col-5 d-flex flex-column justify-content-around">
                        <div>
                            <h1>Ricetta non Trovata...</h1>
                            <p>ci dispiace, non siamo riusciti a trovare la tua pagina</p>
                            <Link to="/"><button className="btn btn-primary">torna alla home</button></Link>
                        </div>
                    </div>
                    <div className="col-7 ps-5">
                        <div style={{ width: "300px" }}>
                            <img src="/img/bruno.png" alt="" />
                        </div>
                    </div>
                </div>
            </div>
        </>

    )
}