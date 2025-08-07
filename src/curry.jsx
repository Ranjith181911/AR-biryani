import React from 'react'

const curry = ({ addToCart }) => {
    const curry=[
        {id:1,img:'photos/curry/chicken.jpg',name:'Chicken Curry',price:100},
        {id:2,img:'photos/curry/muttonc.jpg',name:'Mutton Curry',price:120},
        {id:3,img:'photos/curry/eggc.jpeg',name:'Egg Curry',price:80},
        {id:4,img:'photos/curry/kudalc.jpeg',name:'Kudal Curry',price:100}

    ]
  return (
    <div>
      <div className="container-fluid mt-5">
        <div className="container">
            
            <div className="row row-cols-2 row-cols-md-4">
            {curry.map((c)=> (
                <div className="col" key={c.id}>
                    <div className='card'>
                    <img  src={c.img }alt={c.name} className='card-body-top img-fluid'></img>
                    <div className='card-body'>
                    <h5 className='text-center'>{c.name}</h5>
                    <p className='text-center'>₹{c.price}</p>
                     <div className='text-center'>
                    <button 
                     onClick={() => addToCart(c)}
                    style={{
                        padding: "10px ",
                        backgroundColor: "#ff6347",
                        color: "white",
                        border: "none",
                        borderRadius: "5px",
                        // cursor: "pointer",
                        // transition: "transform 0.3s ease, opacity 0.3s ease",
                      }}>
                        add to cart
                    </button>
                    </div>
                    </div>
                    </div>
                </div>))}
            </div>
            
        </div>
      </div>
    </div>
  )
}

export default curry
