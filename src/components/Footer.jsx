import { Component } from "react";

export default class Footer extends Component {
  constructor(props) {
    super(props);
  }

  render() {
    const { heading, links } = this.props;

    return (
      <div className="footer-column">
        <h4 className="footer-heading">{heading}</h4>
        <ul className="footer-list">
          {links.map((link, index) => (
            <li key={index}>{link}</li>
          ))}
        </ul>
      </div>
    );
  }
}
      // <footer className="footer">
      //   <div className="footer-container">

      //     {/* Logo */}
      //     <div className="footer-logo">
      //       <img
      //         src="https://upload.wikimedia.org/wikipedia/sco/b/bf/KFC_logo.svg"
      //         alt="KFC Logo"
      //       />
      //     </div>

      //     {/* Legal */}
      //     <div className="footer-column">
      //       <h4>Legal</h4>
      //       <p>Terms and Conditions</p>
      //       <p>Privacy Center</p>
      //       <p>Disclaimer</p>
      //       <p>Caution Notice</p>
      //     </div>

      //     {/* KFC India */}
      //     <div className="footer-column">
      //       <h4>KFC India</h4>
      //       <p>About KFC</p>
      //       <p>KFC Care</p>
      //       <p>Careers</p>
      //       <p>Our Golden Past</p>
      //       <p>Responsible Disclosure</p>
      //     </div>

      //     {/* KFC Food */}
      //     <div className="footer-column">
      //       <h4>KFC Food</h4>
      //       <p>Menu</p>
      //       <p>Order Lookup</p>
      //       <p>Gift Card</p>
      //       <p>Nutrition & Allergen</p>
      //     </div>

      //     {/* Support */}
      //     <div className="footer-column">
      //       <h4>Support</h4>
      //       <p>Get Help</p>
      //       <p>Contact Us</p>
      //       <p>KFC Feedback</p>
      //       <p>Privacy Center</p>
      //     </div>

      //     {/* Find KFC */}
      //     <div className="footer-find">
      //       <span className="location-icon">📍</span>
      //       <span>Find A KFC</span>
      //     </div>

      //   </div>
      // </footer>
   