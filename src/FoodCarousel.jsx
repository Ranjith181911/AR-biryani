import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const FoodCarousel = () => {
  const foodItems = [
    { id: 1, name: "Chicken 65", image: "/photos/sidedishe/Chicken 65.jpeg" },
    { id: 2, name: "Grill", image: "/photos/sidedishe/grill2.jpg" },
    { id: 3, name: "Fish", image: "/photos/sidedishe/Fish65.jpg" },
    { id: 4, name: "Lollipop", image: "/photos/sidedishe/lolli.jpg" },
    { id: 5, name: "Prawn", image: "/photos/sidedishe/prawn.jpg" },
    { id: 6, name: "Wings", image: "/photos/sidedishe/wings.jpeg" },
    { id: 7, name: "Mutton pepper fry", image: "/photos/sidedishe/mutton pepper.jpeg" },
    { id: 8, name: "Mutton rost", image: "/photos/sidedishe/mutton rost.jpeg" },
    { id: 9, name: "Eeral fry", image: "/photos/sidedishe/eralfry.jpg" },
  ];

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    responsive: [
      {
        breakpoint: 768,
        settings: { slidesToShow: 2 },
      },
      {
        breakpoint: 480,
        settings: { slidesToShow: 1 },
      },
    ],
  };

  return (
    <div style={{ padding: "20px",overflow:'hidden' }}>
      <h2 style={{ textAlign: "center", marginBottom: "20px" }}>Our Food Items</h2>
      <Slider {...settings}>
        {foodItems.map((item) => (
          <div key={item.id} style={{ padding: "10px" }}>
            <div
              className="food-card"
              style={{
                position: "relative",
                borderRadius: "10px",
                overflow: "hidden",
                boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                backgroundColor: "#fff",
                transition: "transform 0.3s ease",
              }}
            >
              <img
                src={item.image}
                alt={item.name}
                style={{ width: "100%", height: "250px", objectFit: "cover" }}
              />
              <div
                className="food-card-content"
                style={{ padding: "10px", textAlign: "center" }}
              >
                <h3 style={{ margin: "10px 0" }}>{item.name}</h3>
                <button className="add-to-cart-btn">Add to Cart</button>
              </div>
            </div>
          </div>
        ))}
      </Slider>

      {/* Inline CSS */}
      <style>
        
          
        
      </style>
    </div>
  );
};

export default FoodCarousel;
