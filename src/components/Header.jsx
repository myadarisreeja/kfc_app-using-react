import { Component } from "react";

export default class Header extends Component{
    render(){
        return (
      <header className="header">
        {/* Left */}
        <div className="header-left">
          <img
            src="https://upload.wikimedia.org/wikipedia/sco/b/bf/KFC_logo.svg"
            alt="KFC Logo"
            className="logo"
          />
          <nav className="nav">
            <span>Menu</span>
            <span>Deals</span>
          </nav>
        </div>

        {/* Right */}
        <div className="header-right">
          <div className="signin">
            <span className="icon">👤</span>
            <span>Sign In</span>
          </div>
          <div className="cart">
            <span className="bucket">🪣</span>
            <span className="count">0</span>
          </div>
        </div>
      </header>
    );
    }
}