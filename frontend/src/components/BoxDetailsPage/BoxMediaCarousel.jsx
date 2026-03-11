export default function BoxMediaCarousel({ box }) {
    return (
        <div
            id="boxMediaCarousel"
            className="carousel slide"
            data-bs-ride="carousel">
            <div className="carousel-inner">
                {box.medias?.map((img, index) => (
                    <div
                        key={img.id}
                        className={`carousel-item ${index === 0 ? "active" : ""}`}>
                        <img
                            src={img.filename}
                            alt={box.title}
                            className="d-block w-100 rounded-2"
                            style={{ height: '60vh', objectFit: 'cover' }}
                            />
                    </div>
                ))}
            </div>
            <button
                className="carousel-control-prev"
                type="button"
                data-bs-target="#boxMediaCarousel"
                data-bs-slide="prev">
                <span
                    className="carousel-control-prev-icon"
                    aria-hidden="true"></span>
                <span className="visually-hidden">
                    Previous
                </span>
            </button>
            <button
                className="carousel-control-next"
                type="button"
                data-bs-target="#boxMediaCarousel"
                data-bs-slide="next">
                <span
                    className="carousel-control-next-icon"
                    aria-hidden="true"></span>
                <span className="visually-hidden">
                    Next
                </span>
            </button>
        </div>
    )
} 