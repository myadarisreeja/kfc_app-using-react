import { Component } from "react";

export default class About extends Component{
  
      // <section className="about-section">
      //   <h2 className="about-title">ABOUT KFC</h2>

      //   <p className="about-text">
      //     KFC (Kentucky Fried Chicken) is one of the world’s most popular
      //     fast-food brands, famous for its delicious fried chicken prepared
      //     using the iconic secret recipe of 11 herbs and spices.
      //   </p>

      //   <p className="about-text">
      //     Founded by Colonel Harland Sanders in 1930, KFC has grown into a global
      //     brand with restaurants in over 150 countries. In India, KFC offers a
      //     wide range of chicken buckets, burgers, rice bowls, and snacks.
      //   </p>

      //   <p className="about-text">
      //     KFC is committed to quality, taste, hygiene, and customer satisfaction,
      //     providing dine-in, takeaway, and online delivery services.
      //   </p>
      // </section>

      render() {
    const { image, title, minOrderValue, ctaText, detailsLink } = this.props;

    return (
      <div className="offer-card">
        <img src={image} alt={title} className="offer-img" />

        <h3 className="offer-title">{title}</h3>

        <p className="offer-min">
          Min. Order Value {minOrderValue}
        </p>

        <a href="#" className="offer-details">
          {detailsLink}
        </a>

        <button className="offer-btn">{ctaText}</button>
      </div>
    );
    }
}