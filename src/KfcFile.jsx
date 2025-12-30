import { Component } from "react";
import Header from "./components/Header";
import Navbar from "./components/Navbar";
import Menu from "./components/Menu";
import About from "./components/About";
import Footer from "./components/Footer";
import {offerData,footerData} from "./Data";
export default class KfcFile extends Component{
    render(){
    return<>
    <div></div>
      <Header/>
      <Navbar/>
      <Menu/>
      <div className="offers-section">
        <h2 className="offers-title">SAVE MORE AS YOU ORDER</h2>

        <div className="offers-container">
          {offerData.map((offer) => (
            <About
              key={offer.id}
              image={offer.bannerImage}
              title={offer.title}
              minOrderValue={offer.minOrderValue}
              ctaText={offer.ctaText}
              detailsLink={offer.detailsLink}
            />
          ))}
        </div>
      </div>
      <footer className="footer">
        {/* Top */}
        <div className="footer-top">

          {/* Logo */}
          <div className="footer-logo">
            <img
              src={footerData.brand.logo}
              alt={footerData.brand.name}
            />
          </div>

          {/* Columns mapping */}
          <div className="footer-columns">
            {footerData.columns.map((col, index) => (
              <Footer
                key={index}
                heading={col.heading}
                links={col.links}
              />
            ))}
          </div>

          {/* Right */}
          <div className="footer-right">
            <div className="find-kfc">
              📍 {footerData.extras.findStore.text}
            </div>

            <div className="app-buttons">
              <button>Google Play</button>
              <button>App Store</button>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="footer-bottom">
          <p>{footerData.copyright}</p>

          <div className="social-icons">
            <span>◎</span>
            <span>f</span>
            <span>x</span>
          </div>
        </div>
      </footer>
    
      
    </> 
  }
}