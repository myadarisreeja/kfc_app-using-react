import { Component } from "react";

export default class Navbar extends Component{
    render(){
        return (
        <div className="order-navbar">
            <p className="order-text">
            LET'S ORDER FOR DELIVERY, PICK UP, OR DINE-IN
            </p>
            <button className="order-btn">Start Order</button>
        </div>
        );
    }
}