import BoxMediaModal from "./BoxMediaModal"

export default function BoxMediaWrapper({ box }) {
    return (
        <div className="media-wrapper">
            <div className="row">
                <div className="col col-12">
                    <div className="img-wrapper" type="button" data-bs-toggle="modal" data-bs-target="#boxMediaModal">
                        {box?.medias && box.medias.length > 0 ? (
                            <img
                                src={box.medias[0].filename}
                                alt={box.title}
                                className="box-details-img" />
                        ) : (
                            <p>
                                Loading image...
                            </p>
                        )}
                        <i className="zoom-icon zoom-icon-big bi bi-plus-circle-fill"></i>
                    </div>
                </div>
                {
                    box.medias?.map((img, i) => {
                        if (i != 0) {
                            return (
                                <div key={img.id} className="col col-6">
                                    <div className="img-wrapper" type="button" data-bs-toggle="modal" data-bs-target="#boxMediaModal">
                                        <img src={img.filename} alt={img.title} className="box-details-img" />
                                        <i className="zoom-icon zoom-icon-small bi bi-plus-circle-fill"></i>
                                    </div>
                                </div>
                            )
                        }
                    })
                }
            </div>
            <BoxMediaModal box={box} />
        </div >
    )
}