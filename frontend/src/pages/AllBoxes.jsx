import { useEffect, useState } from "react";
import { Link, useSearchParams, useNavigate } from "react-router-dom";
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import { useWishlist } from "../contexts/WishlistContext";
import BoxCard from "../components/BoxCard";

export default function AllBoxes() {
  const [boxes, setBoxes] = useState([]);
  const [searchParams] = useSearchParams();
  const search = searchParams.get("search") || "";
  const region = searchParams.get("region_name") || "";
  const tag = searchParams.get("tags_name") || "";
  const order = searchParams.get("order") || "";
  const price_min = searchParams.get("price_min") || "";
  const price_max = searchParams.get("price_max") || "";
  const navigate = useNavigate();
  const [showFilters, setShowFilters] = useState(false);
  const [searchInput, setSearchInput] = useState(search);
  const [regionInput, setRegionInput] = useState(region);
  const [tagInput, setTagInput] = useState(tag);
  const [orderInput, setOrderInput] = useState(order);
  const [regions, setRegions] = useState([])
  const [tags, setTags] = useState([])
  const [allBoxes, setAllBoxes] = useState([]);
  const [selectedPriceRange, setSelectedPriceRange] = useState("");
  const [notFound, setNotFound] = useState(false);

  const { addToWishlist, removeFromWishlist, isFavourite } = useWishlist();

  const handleSubmit = (e) => {
    e.preventDefault();
    let url = `/boxes?search=${encodeURIComponent(searchInput)}`;
    if (regionInput) url += `&region_name=${encodeURIComponent(regionInput)}`;
    if (tagInput) url += `&tags_name=${encodeURIComponent(tagInput)}`;
    if (orderInput) url += `&order=${encodeURIComponent(orderInput)}`;
    navigate(url);
  };

  const handleFilterClick = () => {
    setShowFilters((prev) => !prev);
  };

  useEffect(() => {
    const params = new URLSearchParams();
    if (search) params.append("search", search);
    if (region) params.append("region_name", regionInput);
    if (tag) params.append("tags_name", tagInput);
    if (order) params.append("order", orderInput);
    if (price_min) params.append("price_min", price_min);
    if (price_max) params.append("price_max", price_max);
    fetch(`http://localhost:3000/api/boxes/filter?${params.toString()}`)
      .then((res) => {
        if (res.status === 404) {
          setNotFound(true);
          setBoxes([]);
          return null;
        }
        setNotFound(false);
        return res.json();
      })
      .then((data) => {
        if (Array.isArray(data)) {
          setBoxes(data);
        } else {
          setBoxes([]);
        }
      });
  }, [search, region, tag, order, price_min, price_max]);


  useEffect(() => {
    fetch('http://localhost:3000/api/regions/')
      .then(res => res.json())
      .then(data => setRegions(data))
  }, []);

  useEffect(() => {
    fetch('http://localhost:3000/api/tags/')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data) && data.length > 0) {
          setTags(data);
        } else {
          setTags([]);
        }
      })
      .catch(() => setTags([]));
  }, []);

  function getGeneralActiveTags(tags, allBoxes) {
    const usedTagNames = new Set();
    allBoxes.forEach(box => {
      if (box.tags && Array.isArray(box.tags)) {
        box.tags.forEach(tag => usedTagNames.add(tag.name));
      }
    });
    return tags.filter(tag => usedTagNames.has(tag.name));
  }

  useEffect(() => {
    // Carica tutte le box solo una volta (per i tag generali)
    fetch('http://localhost:3000/api/boxes')
      .then(res => res.json())
      .then(data => setAllBoxes(Array.isArray(data) ? data : []));
  }, []);

  const box_img_url = `http://localhost:3000/images/boxes/`;

  const handlePriceFilter = (min, max) => {
    setSelectedPriceRange(`${min}-${max}`);
    let url = `/boxes?search=${encodeURIComponent(searchInput)}`;
    if (regionInput) url += `&region_name=${encodeURIComponent(regionInput)}`;
    if (tagInput) url += `&tags_name=${encodeURIComponent(tagInput)}`;
    if (orderInput) url += `&order=${encodeURIComponent(orderInput)}`;
    url += `&price_min=${min}&price_max=${max}`;
    navigate(url);
  };

  return (
    <>
      <div
        className="jumbotron-allboxes d-flex flex-column justify-content-center align-items-center text-white"
        style={{
          background: "url('/img/jumbotrona_allboxes.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          position: "relative",
          minHeight: "320px"
        }}
      >
        <div style={{ zIndex: 1, width: "100%", height:"100%" }} className="text-center my-5" >
          <h1 className="display-5 fw-bold mb-3">Tutto quello che ti serve per un pasto veloce.</h1>
          <p className="lead mb-4">Scopri le nostre box con ingredienti selezionati e ricette originali!</p>
          <form
            className="d-flex flex-lg-row flex-column justify-content-center align-items-center"
            style={{ maxWidth: "60%", margin: "0 auto" }}
            onSubmit={handleSubmit}
          >
            <select
              className="border-0 border-end rounded-start-5 w-100 w-lg-50 px-3 mb-2 mb-lg-0"
              style={{ height: "40px" }}
              value={regionInput}
              onChange={e => setRegionInput(e.target.value)}
            >
              <option value="">Tutte le regioni</option>
              {regions.map(region => (
                <option key={region.name} value={region.name}>{region.name}</option>
              ))}
            </select>
            <input
              className="border-0 border-end w-100 ps-2 w-lg-50 mb-2 mb-lg-0"
              type="search"
              placeholder="Cerca ricette, ingredienti..."
              value={searchInput}
              onChange={e => setSearchInput(e.target.value)}
              style={{ height: "40px"}}
            />
            <select
              className="border-0 w-100 w-lg-50 mb-2 mb-lg-0"
              style={{ height: "40px" }}
              value={tagInput}
              onChange={e => setTagInput(e.target.value)}
            >
              <option value="">Tutte le categorie</option>
              {getGeneralActiveTags(tags, allBoxes).map(tag => (
                <option key={tag.id} value={tag.name}>{tag.name}</option>
              ))}
            </select>
            <button
              className="border-0 btn-light fw-bold text-center rounded-end-5 d-flex justify-content-center align-items-center px-3 mb-2 mb-lg-0"
              type="submit"
              style={{ height: "40px" }}
            >
              <i className="bi bi-search"></i>
            </button>
          </form>
          {/*  <div className="text-end mt-2" style={{ maxWidth: "60%", margin: "0 auto" }}>
            <button
              className="btn btn-primary"
              type="button"
              data-bs-toggle="offcanvas"
              data-bs-target="#offcanvasWithBothOptions"
              aria-controls="offcanvasWithBothOptions"
            >
              Filtra le box
            </button>
            <div
              className="offcanvas offcanvas-end"
              data-bs-scroll="true"
              tabIndex="-1"
              id="offcanvasWithBothOptions"
              aria-labelledby="offcanvasWithBothOptionsLabel"
            >
              <div className="offcanvas-header">
                <h5 className="offcanvas-title" id="offcanvasWithBothOptionsLabel">
                  Filtri
                </h5>
                <button
                  type="button"
                  className="btn-close"
                  data-bs-dismiss="offcanvas"
                  aria-label="Close"
                ></button>
              </div>
              <div className="offcanvas-body">
                <form onSubmit={handleSubmit} role="search">
                  <div className="pt-4" >
                    <input
                      className="form-control bg-transparent w-100"
                      type="text"
                      placeholder="Regione"
                      value={regionInput}
                      onChange={e => setRegionInput(e.target.value)}
                    />
                    <input
                      className="form-control col-7 bg-transparent my-1 w-100"
                      type="text"
                      placeholder="Categoria"
                      value={tagInput}
                      onChange={e => setTagInput(e.target.value)}
                    />
                    <select
                      className="form-control col-7 bg-transparent my-1 w-100"
                      value={orderInput}
                      onChange={e => setOrderInput(e.target.value)}
                    >
                      <option value="">Ordina per...</option>
                      <option value="title_asc">Titolo A-Z</option>
                      <option value="price_desc">Prezzo decrescente</option>
                    </select>
                    <button className="btn btn-outline-dark" type="submit">Search</button>
                  </div>
                </form>
              </div>
            </div> 
          </div>*/}

        </div>
      </div>


      <div className="container mt-5">
        <section id="boxes" className="mb-5">
          <div className="container d-flex flex-lg-row flex-column gap-2 align-items-start">
            <button
              className="btn btn-outline-warning rounded-5 py-0 px-3 fs-6 w-100 w-lg-auto mb-2 mb-lg-0"
              type="button"
              data-bs-toggle="offcanvas"
              data-bs-target="#offcanvasOrder"
              aria-controls="offcanvasOrder"
            >
              Ordina per
            </button>
            <button
              className={`btn btn-outline-warning rounded-5 py-0 px-3 w-100 w-lg-auto mb-2 mb-lg-0 ${selectedPriceRange === "0-10" ? "active" : ""}`}
              onClick={() => handlePriceFilter(0, 10)}
            >
              prezzo 0-10 €
            </button>
            <button
              className={`btn btn-outline-warning rounded-5 py-0 px-3 w-100 w-lg-auto mb-2 mb-lg-0 ${selectedPriceRange === "10-20" ? "active" : ""}`}
              onClick={() => handlePriceFilter(10, 20)}
            >
              prezzo 10-20 €
            </button>
            <button
              className={`btn btn-outline-warning rounded-5 py-0 px-3 w-100 w-lg-auto mb-2 mb-lg-0 ${selectedPriceRange === "20-50" ? "active" : ""}`}
              onClick={() => handlePriceFilter(20, 50)}
            >
              prezzo 20-50 €
            </button>
          </div>
          <div
            className="offcanvas offcanvas-end"
            tabIndex="-1"
            id="offcanvasOrder"
            aria-labelledby="offcanvasOrderLabel"
          >
            <div className="offcanvas-header">
              <h5 className="offcanvas-title" id="offcanvasOrderLabel">Ordina le box</h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="offcanvas"
                aria-label="Close"
              ></button>
            </div>
            <div className="offcanvas-body text-end">
              <form onSubmit={handleSubmit}>
                <select
                  className="form-select w-100"
                  value={orderInput}
                  onChange={e => setOrderInput(e.target.value)}
                >
                  <option value="">Seleziona...</option>
                  <option value="price_asc">
                    Prezzo crescente &#8593;
                  </option>
                  <option value="price_desc">
                    Prezzo decrescente &#8595;
                  </option>
                  <option value="title_asc">
                    Titolo crescente &#8593;
                  </option>
                  <option value="title_desc">
                    Titolo decrescente &#8595;
                  </option>
                </select>
                <button
                  className="btn btn-outline-warning mt-2"
                  type="button"
                  onClick={handleSubmit}
                >
                  filter
                </button>
              </form>
            </div>
          </div>

           <h2 className="text-center my-4">Le nostre Box</h2>
          {notFound ? (
            <h3 className="text-center text-secondary pt-3">nessun risultato</h3>
          ) : (
            <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-3">
              {boxes.map((item) => <BoxCard key={item.id} box={item} />)}
            </div>
          )}
        </section>
      </div>

    </>
  );
}
