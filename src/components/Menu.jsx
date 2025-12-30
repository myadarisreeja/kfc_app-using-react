import { Component } from "react";

export default class Menu extends Component{
    render(){
        return (
      <section className="menu-section">
        {/* Heading */}
        <div className="menu-heading">
          <h2>BROWSE MENU CATEGORIES</h2>
          <div className="line"></div>
        </div>

        {/* Grid */}
        <div className="menu-grid">
          {/* Big card */}
          <div className="menu-card big-card">
            <img
              src="https://images.ctfassets.net/wtodlh47qxpt/wAKmOMcpTm0yfspLrl20B/a49799960b22ba96b733f54971d96825/KFC-category-EPIC-Bucket-1_All-in-one-bucket-delivery_-28th-JAN_1.jpg?fm=webp&fit=fill"
              alt="Epic Bucket"
            />
            <h3>EPIC BUCKET OF THE DAY</h3>
          </div>

          <div className="menu-card">
            <img
              src="https://images.ctfassets.net/wtodlh47qxpt/4AcPJzGNNxfXiF1rWvlydj/2a8548a717ff678fbfb0d881b7367ba8/KFC-Gold-Burger-White-Category-23MAY_4.jpg?fm=webp&fit=fill"
              alt="Gold Edition"
            />
            <h3>GOLD EDITION</h3>
          </div>

          <div className="menu-card">
            <img
              src="https://images.ctfassets.net/wtodlh47qxpt/7zQ4a4xD9BW9Qyl03WlTqR/bbcea04b544b8700ea7fe7834d85feb7/KFC-Box-Meals.jpg?fm=webp&fit=fill"
              alt="Box Meals"
            />
            <h3>BOX MEALS</h3>
          </div>

          <div className="menu-card">
            <img
              src="https://images.ctfassets.net/wtodlh47qxpt/5iYMlSgO8gr09Rjbn185qs/8f330ee5eb94ba4eff4f4552e361218d/KFC-Variety-Bucket.jpg?fm=webp&fit=fill"
              alt="Variety Buckets"
            />
            <h3>VARIETY BUCKETS</h3>
          </div>

          <div className="menu-card">
            <img
              src="https://images.unsplash.com/photo-1608032077018-c9aad9565d29"
              alt="Veg"
            />
            <h3>VEG</h3>
          </div>

          <div className="menu-card">
            <img
              src="https://images.ctfassets.net/wtodlh47qxpt/2A4wJjZ8ZvCyj7RSxI3iTk/f403b8ceb2f120bf7ef36d5a913ddf6f/KFC-White-Chicken-Bucket.jpg?fm=webp&fit=fill"
              alt="Chicken Buckets"
            />
            <h3>CHICKEN BUCKETS</h3>
          </div>

          <div className="menu-card">
            <img
              src="https://images.ctfassets.net/wtodlh47qxpt/3NdeHBtjjYPHMAoOTpEZ0w/d6c6fadd15bcfa8f6bc969aa02207f0c/KFC-Burger.jpg?fm=webp&fit=fill"
              alt="Burgers"
            />
            <h3>BURGERS</h3>
          </div>

          <div className="menu-card">
            <img
              src="https://images.ctfassets.net/wtodlh47qxpt/5VQAImh8fghx8cYtmjRBxu/050c6b65545546ecca314321a5dddc15/CAT89?fm=webp&fit=fill"
              alt="Snacks"
            />
            <h3>SNACKS</h3>
          </div>

          <div className="menu-card">
            <img
              src="https://images.ctfassets.net/wtodlh47qxpt/7tEmaFwdTOKmVNf724nD21/cb386eac4c508bce817d3daa22a1d3b6/KFC-rice-bowl.jpg?fm=webp&fit=fill"
              alt="Rice Bowlz"
            />
            <h3>RICE BOWLZ</h3>
          </div>
        </div>
      </section>
    );
    }
}