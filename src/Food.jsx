import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const Food = ({ addToCart }) => {
  const foodItems = [
    { id: 1, name: "Chicken 65", img: "photos/sidedishe/chicken.jpeg", price:50 },
    { id: 2, name: "Grill", img: "photos/sidedishe/grill2.jpg",price:320 },
    { id: 3, name: "Fish", img: "photos/sidedishe/Fish65.jpg",price:100 },
    { id: 4, name: "Lollipop", img: "photos/sidedishe/lolli.jpg",price:80 },
    { id: 5, name: "Prawn", img: "photos/sidedishe/prawn.jpg",price:100 },
    { id: 6, name: "Wings", img: "photos/sidedishe/wings.jpeg",price:100 },
    { id: 7, name: "Mutton pepper fry", img: "photos/sidedishe/mutton pepper.jpeg",price:150 },
    { id: 8, name: "Mutton rost", img: "photos/sidedishe/mutton rost.jpeg",price:120 },
    { id: 9, name: "Liver fry", img: "photos/sidedishe/eralfry.jpg",price:100 },
   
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
        breakpoint: 768, // Tablet
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 480, // Mobile
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  return (
    <div style={{ padding: "20px", boxSizing: "border-box", overflow: "hidden" }}>
      <h2 style={{ textAlign: "center", marginBottom: "20px" }}>Our Food Items</h2>
      <Slider {...settings}>
        {foodItems.map((item) => (
          <div key={item.id} style={{ padding: "10px" }}>
            <div
              className="card m-3"
              style={{
                position: "relative",
                border: "1px solid #ddd",
                borderRadius: "10px",
                overflow: "hidden",
                textAlign: "center",
                transition: "background-color 0.3s ease",
              }}
            >
              {/* Food Image */}
              <img
                src={item.img}
                alt={item.name}
                style={{
                  width: "100%",
                  height: "250px",
                  objectFit: "cover",
                  
                }}
              />
              
              {/* Overlay and Button */}
              <div
                className="overlay"
               
              >
                <button
                 onClick={() => addToCart(item)}
                  className="add-to-cart-btn"
                  style={{
                    padding: "10px 20px",
                    backgroundColor: "#ff6347",
                    color: "white",
                    border: "none",
                    borderRadius: "5px",
                    cursor: "pointer",
                    transition: "transform 0.3s ease, opacity 0.3s ease",
                  }}
                >
                  Add to Cart
                </button>
              </div>
              {/* Food Name */}
              <h3 style={{ margin: "10px 0" }}>{item.name}</h3>
              <p>₹{item.price}</p>
            </div>
          </div>
        ))}
      </Slider>
      <style>
        
          
      </style>
    </div>
  );
};

export default Food;