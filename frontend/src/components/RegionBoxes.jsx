import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function RegionBoxes({ currentBox }) {
  const [regionBoxes, setRegionBoxes] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerView, setItemsPerView] = useState(3);

  useEffect(() => {
    const updateItemsPerView = () => {
      if (window.innerWidth < 576) {
        setItemsPerView(1);
      } else if (window.innerWidth < 769) {
        setItemsPerView(2);
      } else {
        setItemsPerView(3);
      }
    };

    updateItemsPerView();
    window.addEventListener("resize", updateItemsPerView);
    return () => window.removeEventListener("resize", updateItemsPerView);
  }, []);

  useEffect(() => {
    if (!currentBox?.region?.name) return;
    fetch("http://localhost:3000/api/boxes")
      .then((res) => res.json())
      .then((data) => {
        const filtered = data.filter(
          (box) =>
            box.region?.name === currentBox.region.name &&
            box.id !== currentBox.id
        );
        setRegionBoxes(filtered);
      });
  }, [currentBox]);

  const handleNext = () => {
    if (currentIndex < regionBoxes.length - itemsPerView) {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  if (!currentBox?.region?.name || regionBoxes.length === 0) return null;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
  };

  return (
    <div className="promo w-100 mb-5">
      <h3 className="theme-titles-center">
        Altre box dalla regione: {currentBox.region.name}
      </h3>
      <div className="carousel-container d-flex align-items-center w-100">
        <div className="nav-button">
          {regionBoxes.length > 3 && (
            <button
              className={`navigation-btn ${currentIndex === 0 && "invisible"}`}
              onClick={handlePrev}
              tabIndex={currentIndex === 0 ? -1 : 0}
            >
              <i className="bi bi-chevron-left"></i>
            </button>
          )}
        </div>
        <div className="flex-grow-1">
          <div className="row slider-wrapper justify-content-center">
            {regionBoxes
              .slice(currentIndex, currentIndex + itemsPerView)
              .map((box) => (
                <div
                  className={`slider-item col-12 ${
                    itemsPerView === 1
                      ? ""
                      : itemsPerView === 2
                      ? "col-sm-6"
                      : "col-md-4"
                  }`}
                  key={box.id}
                >
                  <Link to={`/boxes/${box.slug}`} onClick={scrollToTop}>
                    <img
                      className="w-100 h-100 object-fit-cover mb-4"
                      src={box.medias[0].filename}
                      alt="box"
                    />
                  </Link>
                  <div className="promo-details-top d-flex justify-content-center align-items-center fs-5">
                    <div>{box.title}</div>
                  </div>
                  <div className="promo-details-bottom d-flex justify-content-between align-items-center fs-5">
                    <div
                      style={{
                        textDecoration:
                          box.discount_price > 0 ? "line-through" : "none",
                      }}
                    >
                      € {box.price.toFixed(2)}
                    </div>
                    {box.discount_price > 0 && (
                      <div className="promo-price">
                        € {box.discount_price.toFixed(2)}
                      </div>
                    )}
                  </div>
                </div>
              ))}
          </div>
        </div>
        <div className="nav-button">
          {regionBoxes.length > 3 && (
            <button
              className={`navigation-btn ${
                currentIndex >= regionBoxes.length - itemsPerView && "invisible"
              }`}
              onClick={handleNext}
              tabIndex={
                currentIndex >= regionBoxes.length - itemsPerView ? -1 : 0
              }
            >
              <i className="bi bi-chevron-right"></i>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
