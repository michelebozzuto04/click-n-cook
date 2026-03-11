import { useCart } from '../../contexts/CartContext'

function ConfirmPopup({ id }) {

    const { removeFromCart } = useCart();

    return (
        <div class="modal fade" id="staticBackdrop" data-bs-backdrop="static" data-bs-keyboard="false" tabindex="-1" aria-labelledby="staticBackdropLabel" aria-hidden="true">
            <div class="modal-dialog">
                <div class="modal-content">
                    <div class="modal-header">
                        <h1 class="modal-title fs-5" id="staticBackdropLabel">Elimina</h1>
                        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                    </div>
                    <div class="modal-body">
                        Sei sicuro di voler eliminare questo elemento dal tuo carrello?
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-outline-secondary rounded-pill" data-bs-dismiss="modal">Annulla</button>
                        <button type="button" class="btn rounded-pill bg-layout text-light" data-bs-dismiss="modal" onClick={() => removeFromCart(id)}>Si, elimina</button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ConfirmPopup