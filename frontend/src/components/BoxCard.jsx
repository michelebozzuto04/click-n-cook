import { Link } from "react-router-dom"
import { useWishlist } from "../contexts/WishlistContext";

function BoxCard({ box }) {

    const box_img_url = `http://localhost:3000/images/boxes/`;
    const { addToWishlist, removeFromWishlist, isFavourite } = useWishlist();

    return (
        <div className="col mb-3">
            <div
                className={`card h-100 ${box.quantity === 0 && "opacity-50"
                    } ${box.quantity > 0 && "img-zoom"}`}
            >
                <Link
                    to={`/boxes/${box.slug}`}
                    className="text-decoration-none"
                >
                    <div className="card-top position-relative">
                        <img
                            className="w-100 h-100 rounded-top"
                            src={
                                box.images?.[0]?.filename
                                    ? `${box_img_url}${box.slug}/${box.images[0].filename}`
                                    : "/placeholder.png"   // 👈 fallback if no image
                            }
                            alt={box.title}
                        />

                        <div
                          id={`big-heart-${box.id}`}
                          className="big-heart-overlay"
                        >
                          <i className="bi bi-heart-fill big-heart-icon"></i>
                        </div>

                        <div
                          id={`broken-heart-${box.id}`}
                          className="big-heart-overlay"
                        >
                          <i className="bi bi-heartbreak-fill big-heart-icon"></i>
                        </div>

                        <div className="overlay-badge overlay-region-badge">
                            {box.region?.name}
                        </div>
                        <div
                            className="overlay-badge overlay-sold-out-badge bg-danger"
                            style={{
                                display: box.quantity === 0 ? "block" : "none",
                            }}
                        >
                            Esaurito
                        </div>
                        {box.discount_price > 0 && (
                            <div className="overlay-badge overlay-discount-price-badge text-dark">
                                <span className="text-decoration-line-through">
                                    &euro; {box.price.toFixed(2)}
                                </span>
                            </div>
                        )}

                        <div className="overlay-badge overlay-price-badge">
                            &euro; {(box.discount_price > 0
                                ? box.discount_price
                                : box.price
                            )?.toFixed(2)}
                        </div>
                    </div>
                </Link>
                <div className="card-header bg-layout text-white rounded-0 d-flex justify-content-between align-items-center h-100">
                    <h4 className="mb-0">{box.title}</h4>
                    <button
                        className="btn p-0 border-0 bg-transparent"
                        onClick={() => isFavourite(box.id) ? removeFromWishlist(box.id) : addToWishlist(box)}
                    >
                        <i
                            className={`bi ${isFavourite(box.id) ? "bi-heart-fill" : "bi-heart"} heart-icon`}
                        ></i>
                    </button>
                </div>
            </div>
        </div>
    )
}

export default BoxCard