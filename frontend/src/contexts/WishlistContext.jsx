import { createContext, useContext, useState, useEffect } from "react";

const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {
    const [wishlist, setWishlist] = useState(() => {
        const savedWishlist = localStorage.getItem("wishlist");
        return savedWishlist ? JSON.parse(savedWishlist) : [];
    });

    // persist in localStorage
    useEffect(() => {
        localStorage.setItem("wishlist", JSON.stringify(wishlist));
    }, [wishlist]);

    const addToWishlist = (product) => {
        setWishlist((prevWishlist) => {
            const existingItem = prevWishlist.find((item) => item.id === product.id);

            if (existingItem) {
                return prevWishlist.map((item) =>
                    item.id === product.id
                        ? {
                            ...item
                        }
                        : item
                );
            } else {
                return [
                    ...prevWishlist,
                    {
                        id: product.id,
                        title: product.title,
                        slug: product.slug,
                        images: product.images,
                        price: product.price,
                        discount_price: product.discount_price,
                        quantity: product.quantity,
                        region: product.region
                    },
                ];
            }
        });
        const fullHeart = document.getElementById(`big-heart-${product.id}`);
        fullHeart.classList.remove("show");
        void fullHeart.offsetWidth;
        fullHeart.classList.add("show");
    };
    
    const removeFromWishlist = (id) => {
        setWishlist((prevWishlist) => {
        const brokenHeart = document.getElementById(`broken-heart-${id}`);
        brokenHeart.classList.remove("show");
        void brokenHeart.offsetWidth;
        brokenHeart.classList.add("show");
        return prevWishlist.filter((item) => item.id !== id);
        });
    };

    const isFavourite = (id) => {
        const isFavourite = wishlist.find((item) => item.id === id ? true : false);
        return isFavourite
    }

    console.log("Wishlist: ", wishlist);


    return (
        <WishlistContext.Provider value={{ wishlist, addToWishlist, removeFromWishlist, isFavourite }}>
            {children}
        </WishlistContext.Provider>
    );
};

export const useWishlist = () => useContext(WishlistContext);
