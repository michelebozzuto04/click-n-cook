import { useEffect, useState } from "react";
import ProductHighlightCarousel from "../components/ProductHighlightCarousel";
import { Link } from "react-router-dom";

export default function HomePage() {
  const [boxes, setBoxes] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/api/boxes")
      .then((res) => res.json())
      .then((data) => setBoxes(data));
  }, []);

  const discountedBoxes = boxes.filter((box) => box.discount_price > 0 && box.quantity > 0)
  const seasonalBoxes = boxes.filter((box) => box?.tags && box.tags.some((tag) => tag.name === "Invernale") && box.quantity > 0)
  console.log(discountedBoxes);
  console.log(seasonalBoxes);

  return (
    <>
      <div className="container-md mt-5">
        <div className="jumbotron shadow rounded mb-5">
          <img
            className="jumbotron-img rounded img-fluid"
            src="/img/jumbotron.jpg"
            alt="jumbotron"
          />
          <div className="jumbotron-text rounded">
            <h1 className="display-4 fw-bold">Benvenuto su Click'n'Cook!</h1>
            <p>
              Lo senti questo profumino? Click'n'Cook porta le
              migliori ricette della tradizione italiana direttamente a casa
              tua!
            </p>
            <Link
              className="btn bg-layout btn-lg text-white fw-semibold mt-3 shadow"
              to="/boxes"
            >
              Scopri le ricette
            </Link>
          </div>
        </div>
        <section className="text-center mb-5">
          <h2 className="mb-4">Come funziona Click'n'Cook?</h2>
          <div className="row g-4">
            <div className="col-12 col-md-4">
              <div className="card h-100 shadow-sm">
                <div className="card-body">
                  <i className="bi bi-basket display-5 text-success mb-3"></i>
                  <h5 className="card-title">Scegli la tua ricetta</h5>
                  <p className="card-text">
                    Esplora il nostro ricettario e seleziona la ricetta che vuoi
                    provare: piatti tradizionali, innovativi o su misura per te.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-12 col-md-4">
              <div className="card h-100 shadow-sm">
                <div className="card-body">
                  <i className="bi bi-box-seam display-5 text-danger-emphasis mb-3"></i>
                  <h5 className="card-title">Ricevi la box a casa</h5>
                  <p className="card-text">
                    Ricevi comodamente a casa una box con tutti gli ingredienti
                    freschi e già porzionati, pronti per essere cucinati.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-12 col-md-4">
              <div className="card h-100 shadow-sm">
                <div className="card-body">
                  <i className="bi bi-clipboard-check display-5 text-warning mb-3"></i>
                  <h5 className="card-title">Cucina e conserva la ricetta</h5>
                  <p className="card-text">
                    Segui le istruzioni dettagliate incluse nella box e conserva
                    la scheda per rifare la ricetta ogni volta che vuoi!
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="highlights">
          <div className="promo w-100 row align-items-center mb-5">
            <h3 className="text-center mb-3">
              In promozione
            </h3>
            <h5 className="text-center mb-5">
              Non hai più scuse per resistere... Gusta le nostre ricette in promozione!
            </h5>
            <ProductHighlightCarousel boxes={discountedBoxes} />
          </div>
          <div className="promo w-100 row align-items-center mb-5">
            <h3 className="text-center mb-3">
              Stagionali
            </h3>
            <h5 className="text-center mb-5">
              L'estate è finita... Un ottimo motivo per scoprire le nostre specialità autunnali!
            </h5>
            <ProductHighlightCarousel boxes={seasonalBoxes} />
          </div>
        </section>
      </div>
    </>
  );
}
