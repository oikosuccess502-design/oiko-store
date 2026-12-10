import React from "react";
import "../Styles/Header.css";
import basket from "../assets/basket.png";
import { RiArrowDownSLine } from "react-icons/ri";
import { IoHeartOutline } from "react-icons/io5";
import { BsCart3 } from "react-icons/bs";
import { CiSearch } from "react-icons/ci";

const Header = () => {
  return (
    <header className="header_container">
      <section className="header_wrapper">
        <article className="header_left">
          <div className="header_image">
            <img src={basket} width={100} height={80} alt="" />
          </div>
          <p>
            OIKO <br />
            SUCELO
          </p>
        </article>
        <article className="header_middle">
          <button className="home_button">HOME</button>
          <p>
            shop <RiArrowDownSLine />
          </p>
          <p>
            Categories <RiArrowDownSLine />
          </p>
          <p>About</p>
          <p>Contact</p>
        </article>
        <article className="header_search">
          <button className="header_search_icon">
            <CiSearch />
          </button>
          <input
            className="header_input"
            type="search"
            placeholder="search for product..."
          />
          <button className="header_button2">Search</button>
        </article>
        <article className="header_right">
          <IoHeartOutline />
          <BsCart3 />
          <p>
            Accounts <RiArrowDownSLine />
          </p>
        </article>
      </section>
    </header>
  );
};

export default Header;
