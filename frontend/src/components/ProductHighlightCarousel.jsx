import { useEffect, useState } from "react"
import { Link } from "react-router-dom";

export default function ProductHighlightCarousel({ boxes }) {

    const [currentIndex, setCurrentIndex] = useState(0);
    const handleNext = () => {

        if (currentIndex < boxes.length - itemsPerView) {
            setCurrentIndex((prevIndex) => prevIndex + 1);
        }
    };
    const handlePrev = () => {
        if (currentIndex > 0) {
            setCurrentIndex((prevIndex) => prevIndex - 1);
        }
    };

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


    return (
        <div className="carousel-container d-flex align-items-center w-100">
            <div className="nav-button">
                <button
                    className={`navigation-btn ${currentIndex === 0 && "invisible"}`}
                    onClick={handlePrev}
                    tabIndex={currentIndex === 0 ? -1 : 0}
                >
                    <i className="bi bi-chevron-left"></i>
                </button>
            </div>
            <div className="flex-grow-1">
                <div className="row slider-wrapper justify-content-center">
                    {
                        boxes.slice(currentIndex, currentIndex + itemsPerView).map((box) => (
                            <div
                                className={`slider-item col-12 ${itemsPerView === 2 ? "col-sm-6" : itemsPerView === 3 && "col-md-4"}`}
                                key={box.id}
                            >
                                <Link to={`/boxes/${box.slug}`}>
                                    <img className="w-100 h-100 object-fit-cover mb-4" src={box.medias[0].filename} alt="box" />
                                </Link>
                                <div className="promo-details-top d-flex justify-content-center align-items-center fs-5">
                                    <div>
                                        {box.title}
                                    </div>
                                </div>
                                <div className="promo-details-bottom d-flex align-items-center fs-5"
                                    style={{
                                        justifyContent: box.discount_price > 0 ? "space-between" : "center"
                                    }}>
                                    <div style={{
                                        textDecoration: "line-through",
                                        display: box.discount_price > 0 ? "block" : "none"
                                    }}>
                                        € {box.price.toFixed(2)}
                                    </div>
                                    <div className="promo-price"
                                        style={{
                                            display: box.discount_price > 0 ? "block" : "none"
                                        }}>
                                        € {box.discount_price.toFixed(2)}
                                    </div>
                                    <div className="promo-price"
                                        style={{
                                            display: box.discount_price > 0 ? "none" : "block"
                                        }}>
                                        € {box.price.toFixed(2)}
                                    </div>
                                </div>
                            </div>
                        ))
                    }
                </div>
            </div>
            <div className="nav-button">
                <button
                    className={`navigation-btn ${currentIndex >= boxes.length - itemsPerView && "invisible"}`}
                    onClick={handleNext}
                    tabIndex={currentIndex >= boxes.length - itemsPerView ? -1 : 0}>
                    <i className="bi bi-chevron-right"></i>
                </button>
            </div>
        </div>
    )
}