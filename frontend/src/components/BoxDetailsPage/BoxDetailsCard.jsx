import { useState, useEffect } from "react";
import RegionBoxes from "../RegionBoxes";
import { useCart } from "../../contexts/CartContext";
import BoxMediaWrapper from "./BoxMediaWrapper";
import BoxInfoWrapper from "./BoxInfoWrapper";

export default function BoxDetailsCard({ box }) {

  const { cart, calculateFreeShipping } = useCart();
  const boxInCart = cart.find(cartItem => cartItem.box_id === box.id)
  const [productAmount, setProductAmount] = useState(
    boxInCart ? boxInCart.quantity : 1
  );

  const [shippingCaption, setShippingCaption] = useState(0)

  let cartTotal = 0;
  cart.forEach(item => {
    cartTotal += (item.discount_price > 0 ? item.discount_price : item.price) * item.quantity;
  });
  console.log(cartTotal);

  function increaseAmount(productAmount) {
    setProductAmount(productAmount + 1)
  };

  function decreaseAmount(productAmount) {
    setProductAmount(productAmount - 1)
  };

  useEffect(() => {
    if (boxInCart) {
      setProductAmount(boxInCart.quantity);
    };
  }, [boxInCart]);

  useEffect(() => {
    setShippingCaption(
      calculateFreeShipping(cartTotal).toFixed(2)
    );
  }, [cartTotal, box]);

  const box_properties = [
    {
      id: 1,
      name: "Regione",
      content: `${box?.region && box.region.name}`,
      icon_url: "/icons/regione-italiana.png"
    },
    {
      id: 2,
      name: "Porzioni",
      content: `${box.servings} porzioni`,
      icon_url: "/icons/porzioni.png"
    },
    {
      id: 3,
      name: "Tempo di Preparazione",
      content: `${box.preparation_time} minuti`,
      icon_url: "/icons/tempo-di-preparazione.png"
    },
    {
      id: 4,
      name: "Apporto Calorico",
      content: `${box.calories} kcal`,
      icon_url: "/icons/calorie.png"
    },
    {
      id: 5,
      name: "Tempo di Conservazione",
      content: box.preservation_time > 1 ? `${box.preservation_time} settimane` : `${box.preservation_time} settimana`,
      icon_url: "/icons/tempo-di-conservazione.png"
    },
    {
      id: 6,
      name: "Utensili",
      content: `${box.equipments}`,
      icon_url: "/icons/utensili.png"
    },
    {
      id: 7,
      name: "Allergeni",
      content: `${box.allergens}`,
      icon_url: "/icons/allergeni.png"
    },
    {
      id: 8,
      name: "Preparazione",
      content: `${box.preparation_steps}`,
      icon_url: "/icons/preparazione.png"
    }
  ]

  return (
    <>
      <section className="product-card row row-cols-sm-1 row-cols-lg-2 row-gap-3 mb-5 mt-3">
        <BoxMediaWrapper box={box} />
        <div className="product-wrapper">
          <BoxInfoWrapper
            box={box}
            boxInCart={boxInCart}
            box_properties={box_properties}
            increaseAmount={increaseAmount}
            decreaseAmount={decreaseAmount}
            productAmount={productAmount} />
        </div>
      </section >
      <section className="product-details my-5">
        <div className="product-tags row row-cols-2 row-cols-sm-3 row-cols-lg-6 row-gap-4 pt-5 mb-5 justify-content-around">
          {
            box?.tags && box.tags.length > 0 ? box.tags.map((tag) => {
              return (
                <div key={tag.id} className="d-flex flex-column align-items-center h-100 text-center">
                  <div className="tag-container mb-3">
                    <img className="tag-icon" src={tag.icon} alt={tag.name} />
                  </div>
                  <div className="tag-description-container">
                    <span>
                      {tag.name}
                    </span>
                  </div>
                </div>
              )
            }) : "Loading Tags..."
          }
        </div>
        <div className="product-description row row-cols-1 row-cols-lg-2 pt-4">
          <div className="details-icons my-3">
            <h3>
              Caratteristiche Box
            </h3>
            <ul className="list-unstyled pt-3">
              {
                box_properties.map((property) => {
                  if (property.id < 7) {
                    return (
                      <li key={property.id} className="row my-4 align-items-center">
                        <div className="col col-3 col-sm-2 d-flex overflow-hidden">
                          <img className="property-icon" src={property.icon_url} alt={property.name} />
                        </div>
                        <div className="col col-9 col-sm-10 neg-margin">
                          <span className="fs-5"
                            style={{
                              fontWeight: "600"
                            }}>
                            {`${property.name}: `}
                          </span>
                          <span className="fs-5">
                            {property.content}
                          </span>
                        </div>
                      </li>
                    )
                  }
                })
              }
            </ul>
          </div>
          <div className="product-info my-3">
            <h3>
              Da Sapere
            </h3>
            <ul className="list-unstyled pt-3">
              {
                box_properties.map((property) => {
                  if (property.id > 6) {
                    return (
                      <li key={property.id} className="row my-4 align-items-center">
                        <div className="col col-3 col-sm-2 d-flex overflow-hidden">
                          <img className="property-icon" src={property.icon_url} alt={property.name} />
                        </div>
                        <div className="col col-9 col-sm-10 neg-margin">
                          <span className="fs-5"
                            style={{
                              fontWeight: "600"
                            }}>
                            {`${property.name}: `}
                          </span>
                          <span className="fs-5">
                            {property.content}
                          </span>
                        </div>
                      </li>
                    )
                  }
                })
              }
              <li className="row my-4 align-items-center">
                <div className="col col-3 col-sm-2 d-flex overflow-hidden">
                  <img className="property-icon" src="/icons/ingredienti.png" alt="Ingredienti" />
                </div>
                <div className="col col-9 col-sm-10 neg-margin">
                  <span className="fs-5"
                    style={{
                      fontWeight: "600"
                    }}>
                    {
                      `Ingredienti: `
                    }
                  </span>
                  <span className="fs-5">
                    {box?.ingredients?.map(i => i.name).join(", ")}
                  </span>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </section>
      <section className="highlights mt-5">
        <RegionBoxes currentBox={box} />
      </section>
    </>
  )
}
