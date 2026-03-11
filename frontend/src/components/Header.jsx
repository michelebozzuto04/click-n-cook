import { Link, NavLink, useNavigate } from "react-router-dom";
import { useCart } from "../contexts/CartContext";
import { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import * as bootstrap from "bootstrap";
import { useWishlist } from "../contexts/WishlistContext";

export default function Header({ search, setSearch }) {
  const { cart } = useCart();
  const { wishlist } = useWishlist();
  const navigate = useNavigate();

  useEffect(() => {
    const navLinks = document.querySelectorAll(".navbar-nav .nav-link");
    const navbarCollapse = document.getElementById("collapsibleNavId");

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        const bsCollapse = new bootstrap.Collapse(navbarCollapse, {
          toggle: false,
        });
        bsCollapse.hide();
      });
    });

    return () => {
      navLinks.forEach((link) => {
        link.removeEventListener("click", () => {});
      });
    };
  }, []);

  const navLinks = [
    {
      id: 1,
      to: "/",
      text: "Home",
    },
    {
      id: 2,
      to: "/boxes",
      text: "Le nostre Box",
    },
    {
      id: 3,
      to: "/aboutus",
      text: "Chi siamo",
    },
    {
      id: 4,
      to: "/faq",
      text: "FAQ",
    },
    {
      id: 5,
      to: "/wishlist",
      text: (
        <div className="position-relative">
           <i className={`bi bi-heart-fill heart-icon ${wishlist.length > 0 ? "text-danger" : "text-light"}`}></i>
        </div>
      ),
    },
    {
      id: 6,
      to: "/cart",
      text: (
        <div className="position-relative">
          <i className="bi bi-cart4 cart-icon"></i>
          <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
            {cart.length}
          </span>
        </div>
      ),
    },
  ];

  return (
    <>
      <nav className="navbar navbar-expand-sm navbar-light bg-layout shadow fixed-top">
        <div className="container">
          <Link to="/">
            <img className="nav-logo" src="../img/logo-navbar.png" alt="logo" />
          </Link>
          <button
            className="navbar-toggler d-lg-none"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#collapsibleNavId"
            aria-controls="collapsibleNavId"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="collapsibleNavId">
            <ul className="navbar-nav ms-auto d-flex align-items-center mt-lg-0">
              {navLinks.map((link) => {
                return (
                  <li key={link.id} className="nav-item">
                    <NavLink
                      className={({ isActive }) =>
                        `nav-link fw-bold ${
                          isActive ? "text-dark" : "text-light"
                        }`
                      }
                      to={link.to}
                      aria-current="page"
                    >
                      {link.text}
                    </NavLink>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
}
