export default function BoxCounter({ box, productAmount, increaseAmount, decreaseAmount }) {
    return (
        <div className="quantity-button">
            <button
                className="value-control decrease-control"
                onClick={() => decreaseAmount(productAmount)}
                title="Decrease value"
                aria-label="Decrease value"
                disabled={productAmount === 1 || box.quantity === 0}>
                <i className="bi bi-dash-lg"></i>
            </button>
            <input
                className="quantity-input"
                type="number"
                name="quantity-input"
                id="quantity-input"
                value={productAmount}
                disabled={box.quantity === 0}
                readOnly />
            <button
                className="value-control increase-control"
                onClick={() => increaseAmount(productAmount)}
                title="Increase value"
                aria-label="Increase value"
                disabled={productAmount === box.quantity || box.quantity === 0}>
                <i className="bi bi-plus-lg"></i>
            </button>
        </div>
    )
}