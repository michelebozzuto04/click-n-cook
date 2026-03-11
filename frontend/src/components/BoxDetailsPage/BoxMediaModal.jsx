import BoxMediaCarousel from "./BoxMediaCarousel";

export default function BoxMediaModal({ box }) {
    return (
        <div className="media-modal">
            <div className="modal fade" id="boxMediaModal" tabIndex="-1" aria-labelledby="boxMediaModalLabel" aria-hidden="true">
                <div className="modal-dialog modal-dialog-centered modal-lg">
                    <div className="modal-content">
                        <div className="modal-body p-0">
                            <BoxMediaCarousel box={box} />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}