import BoxCard from '../components/BoxCard';
import { useWishlist } from '../contexts/WishlistContext'
import { Link } from "react-router-dom";

function WishlistPage() {

    const { wishlist, removeFromWishlist, isFavourite } = useWishlist();

    return (
        <>
            {
                wishlist.length === 0 ? (
                    <h1 className='cart-empty-title'>La tua wishlist è vuota.</h1>
                ) : (
                    <div className="container my-5">
                        <h2 className='theme-titles'>
                            La tua wishlist ({wishlist.length > 1 ? `${wishlist.length} prodotti` : `${wishlist.length} prodotto`})
                        </h2>

                        <section id="boxes" className="mb-5">
                            <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-3">
                                {wishlist.map((item) => <BoxCard key={item.id} box={item} />)}
                            </div>
                        </section>
                    </div>
                )
            }
        </>
    )
}

export default WishlistPage