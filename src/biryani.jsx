 import React from 'react'

const biryani = ({ addToCart }) => {
    const biryani1=[
        {id:1, name:'Chicken ',img:"photos/biryani/chicken.png",price:150},
        {id:2, name:'Mutton',img:'photos/biryani/mutton.png',price:200},
        {id:3, name:'Nalli',img:'photos/biryani/nalli.png',price:220},
        {id:4, name:'Fish',img:'photos/biryani/fish.png',price:150},]
        const biryani2=[
        {id:5, name:'Nattukoli',img:'photos/biryani/nattukoli.jpg',price:200},
        {id:6, name:'Prawn ',img:'photos/biryani/prawn.png',price:200},
        {id:7, name:'Egg ',img:'photos/biryani/egg.png',price:150},
        {id:8, name:'Special',img:'photos/biryani/special.png',price:300},       
    ]
  return (
    <div className='mt-5'>
     <h1 className='text-center'>Flavor's of Biryani</h1>

<div className="container-fluid mt-5">
      <div className="container">
        <div className="row row-cols-2 row-cols-md-4" >
          {biryani1.map((o) => (
            <div className="col" key={o.id}>
              <div className="card">
                <img src={o.img} className="card-img-top" alt={o.name} />
                <div className="card-body text-center">
                    <h5 className="card-text ">{o.name}</h5>
                    <p className=''>₹{o.price}</p>
                    <div className=' overly' >
                    <button   onClick={() => addToCart(o)}
                  style={{
                    padding: "10px ",
                    backgroundColor: "#ff6347",
                    color: "white",
                    border: "none",
                    borderRadius: "5px",
                    // cursor: "pointer",
                    // transition: "transform 0.3s ease, opacity 0.3s ease",
                  }}>add to cart</button>
                  </div>

                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>

   
     <div className="container-fluid mt-5">
      <div className="container">
        <div className="row row-cols-2 row-cols-md-4" >
          {biryani2.map((o) => (
            <div className="col " key={o.id}>
              <div className="card">
                <img src={o.img} className="card-img-top" alt={o.name} />
                <div className="card-body text-center">
                    <h5 className="card-text  ">{o.name}</h5>
                    <p className=''>₹{o.price}</p>
                    <div className=' overly' >
                    <button   onClick={() => props.addToCart(item)}
                  style={{
                    padding: "10px ",
                    backgroundColor: "#ff6347",
                    color: "white",
                    border: "none",
                    borderRadius: "5px",
                    // cursor: "pointer",
                    // transition: "transform 0.3s ease, opacity 0.3s ease",
                  }}>add to cart</button>
                  </div>

                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>


    </div>
  )
}

export default biryani
