import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import BoxDetailsCard from "../components/BoxDetailsPage/BoxDetailsCard";

export default function BoxDetailsPage() {
  const { slug } = useParams();
  const box_url = `http://localhost:3000/api/boxes/${slug}`;
  const box_tag_icon_url = `http://localhost:3000/icons/tags/`;
  const box_ingredient_icon_url = `http://localhost:3000/icons/ingredients/`;
  const [box, setBox] = useState({});
  const navigation = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
    fetch(box_url)
      .then((res) => res.json())
      .then((data) => setBox(data));
  }, [slug]);

  console.log(box);

  return (
    <>
      <main>
        <div className="container my-3">
          <div>
            <button
              className="navigation-btn"
              onClick={() => navigation("/boxes")}
            >
              <i className="bi bi-chevron-left"></i>
              {`    Torna alla lista`}
            </button>
          </div>
          {
            <BoxDetailsCard
              key={box.id}
              box={box}
              box_ingredient_icon_url={box_ingredient_icon_url}
            />
          }
        </div>
      </main>
    </>
  );
}
