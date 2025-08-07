import './App.css'
import React, { useState } from 'react'
import Biriyani from './biryani';
import Food from './food';
import Curry from './curry';
import Juice from './juice';
import Footer from './footer'
import Table from './Table1'
import Welcome from './welcome'







const home = () => {



  const [cartItems, setCartItems] = useState([]);



  const addToCart = (item) => {
    const existingItem = cartItems.find(cartItem => cartItem.id === item.id);

    if (existingItem) {
      setCartItems(prevItems =>
        prevItems.map(cartItem =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        )
      );
    } else {
      setCartItems(prevItems => [...prevItems, { ...item, quantity: 1 }]);
    }
  };


  const increment = (id) => {
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };


  const decrement = (id) => {
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === id
          ? { ...item, quantity: item.quantity > 1 ? item.quantity - 1 : 1 }
          : item
      )
    );
  };


  const removeItem = (id) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== id));
  };


  const [tablebooking, settablebooking] = useState([]); 






  const [showPayment, setShowPayment] = useState(false);
  const [showRightCanvas, setShowRightCanvas] = useState(false);
  const [copiedCartItems, setCopiedCartItems] = useState([]);

  
  const paymentTotal = copiedCartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleOrderNowClick = () => {
    
    setCopiedCartItems([...cartItems]);
  
    
    setShowPayment(true);
    setShowRightCanvas(true);
  
    
    const leftOffcanvasEl = document.getElementById('offcanvasLeft');
    const leftOffcanvasInstance = bootstrap.Offcanvas.getInstance(leftOffcanvasEl);
    if (leftOffcanvasInstance) {
      leftOffcanvasInstance.hide();
    }
  
    
    setTimeout(() => {
      const rightCanvasEl = document.getElementById('offcanvasRight');
      const rightCanvasInstance = new bootstrap.Offcanvas(rightCanvasEl);
      rightCanvasInstance.show();
  
      
      clearCart(); 
    }, 500);
  };
  

  const handlePayNow = () => {
    const rightOffcanvasEl = document.getElementById('offcanvasRight');
    const rightOffcanvasInstance = bootstrap.Offcanvas.getInstance(rightOffcanvasEl);
  
    if (rightOffcanvasInstance) {
      rightOffcanvasInstance.hide(); 
    }
    
  
    setTimeout(() => {
      alert('✅ Ready to Order!');
    }, 500);
  };
  




  return (
    <div >



      <div className='video'>
        <video autoPlay muted loop id="bgVideo">
          <source src="src/assets/photos/video.mp4" type="video/mp4" />
        </video>

        {/* Overlay Content */}
        <div className="overlay-content text-white text-center">
          <h1>Welcome to AR BIRIYANI</h1>
          <p>Deliciousness on every plate 🍽️</p>
        </div>

      </div>

      {/* Navbar */}
      <div className="vid1">
        <nav className="navbar navbar-expand-lg fixed-top navbar-dark bg-transparent">
          <div className="container-fluid">
            <a className="navbar-brand mx-auto fw-bold text-white fs-5" href="#">AR BIRIYANI</a>

            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="offcanvas"
              data-bs-target="#mobileMenu"
            >
              <span className="navbar-toggler-icon"></span>
            </button>

            <div className="collapse navbar-collapse justify-content-center d-none d-lg-flex">
              <ul className="navbar-nav">
                <li className="nav-item">
                  <a className="nav-link" href="/home">
                    <small>Home</small>
                  </a>
                </li>

                <li className="nav-item">
                  <a className="nav-link " href="#" >
                    <small>Menu</small>
                  </a>
                </li>

                <li className="nav-item">
                  <a className="nav-link" href="#" data-bs-toggle="offcanvas" data-bs-target="#offcanvasLeft">
                    <small>Book a Table</small>
                  </a>
                </li>

              </ul>
            </div>
            <div className='d-flex justify-content-end'>
              <div style={{ fontSize: '18px' }}>
                <i className="bi bi-person text-white"></i>

                {/* <i class="fas fa-utensils text-white"></i> */}


              </div>
              <div className='text-white mx-2' data-bs-toggle="offcanvas" data-bs-target="#offcanvasLeft" >
                <i class="bi bi-cart2">
                  <span className="position-absolute top-15  start-99 translate-middle badge rounded-pill bg-dark" style={{ fontSize: '8px' }} >
                    {cartItems.reduce((total, item) => total + item.quantity, 0)}
                  </span>
                </i>
              </div>
              <div className='' data-bs-toggle="offcanvas" data-bs-target="#offcanvasRight">
                <i className="fas fa-concierge-bell text-white my-1"
                  style={{ fontSize: '19px', cursor: 'pointer' }}
                  
                ></i>
              </div>



            </div>
          </div>
        </nav>

        {/* Offcanvas Panels */}
        <div className="offcanvas offcanvas-start" id="offcanvasLeft">
          <div className="offcanvas-header">
            <h5 className="offcanvas-title">Welcome to AR BIRIYANI! 😋</h5>
            <button type="button" className="btn-close" data-bs-dismiss="offcanvas"></button>
          </div>
          <div className="offcanvas-body">

            <h5>Your Cart:</h5>
            {cartItems.length === 0 ? (
              <p>Your cart is empty.</p>
            ) : (
              <div className=''>

                {cartItems.map((item) => (

                  <div key={item.id} className="card m-1 text-center " width={500}>
                    <div className='cart-item row'>
                      <div className='col-6'>
                        <img src={item.img} alt={item.name} width={200}
                          style={{
                            width: "100px",
                            height: "100px",
                            objectFit: "cover",
                            borderRadius: "12px", 
                            marginRight: "10px",
                            marginTop: "20px"
                          }} />
                      </div>
                      <div className=' card-body  cart-details col-6'>
                        <p>{item.name}</p>
                        <p>₹ {item.price}</p>
                        <div className='cart-controls'>
                          <button className='btn btn-sm btn-outline-dark mx-1' onClick={() => decrement(item.id)}>
                            -
                          </button>
                          <span className='mx-2 '>{item.quantity}</span>

                          <button className='btn btn-sm btn-outline-dark mx-1' onClick={() => increment(item.id)}>
                            +
                          </button>

                          <button className='btn btn-sm btn-outline-danger mx-1 delete-btn' onClick={() => removeItem(item.id)}>
                            <i className='bi bi-trash3 '></i>
                          </button>
                        </div>


                      </div>
                      <div />
                    </div>
                  </div>
                ))}
                <h6>_______________________________________________________</h6>
                <h6 className='text-end'>Total: ₹ {cartItems.reduce((total, item) => total + item.price * item.quantity, 0)}</h6>
                <div className='d-flex justify-content-center'><button className='btn btn-success'  onClick={handleOrderNowClick}>order now</button></div>
              </div>

            )}






          </div>

        </div>

        <div className="offcanvas offcanvas-end" id="offcanvasRight">
  <div className="offcanvas-header">
    <h5 className="offcanvas-title">click to pay 😋</h5>
    <button type="button" className="btn-close" data-bs-dismiss="offcanvas"></button>
  </div>

  <div className="offcanvas-body">
    {showPayment ? (
      <div className="text-center">
        <h6 className="mt-3">🧾 Order Summary</h6>
        {copiedCartItems.map((item) => (
          <p key={item.id}>
            {item.name} x {item.quantity} — ₹ {item.price * item.quantity}
          </p>
        ))}
        <h5>Total: ₹ {paymentTotal}</h5>

        <button className="btn btn-primary mt-2" onClick={handlePayNow}>Pay Now</button>
      </div>
    ) : (
      <p className="text-center">Click cart to start order.</p>
    )}
  </div>
</div>


          
        {/* <div className="offcanvas offcanvas-start" id="offcanvasLeft">
          <div className="offcanvas-header">
            <h5 className="offcanvas-title">Order Now</h5>
            <button type="button" className="btn-close" data-bs-dismiss="offcanvas"></button>
          </div>
          <div className="offcanvas-body">
            <p>Select your biriyani and order now! 🍛</p>
            <div className="offcanvas-body">
              {tablebooking.length === 0 ? (
                <p>No bookings yet.</p>
              ) : (
                <div>
                  <h5>Booking Details:</h5>
                  {tablebooking.map((booking, index) => (
                    <div key={index} className="mb-3 p-2 border rounded">
                      <p><strong>Name:</strong> {booking.name}</p>
                      <p><strong>Phone:</strong> {booking.phone}</p>
                      <p><strong>Date:</strong> {booking.date}</p>
                      <p><strong>Time:</strong> {booking.time}</p>
                      <p><strong>No. of Guests:</strong> {booking.guest}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>
        </div> */}

        



        {/* Mobile Menu */}
        <div className="offcanvas offcanvas-end d-lg-none" id="mobileMenu">
          <div className="offcanvas-header">
            <h5 className="offcanvas-title">Menu</h5>
            <button type="button" className="btn-close" data-bs-dismiss="offcanvas"></button>
          </div>
          <div className="offcanvas-body">
            <ul className="navbar-nav">
              <li className="nav-item">
                <a className="nav-link" href="/home">
                  Home
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#" >
                  <small>Menu</small>
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#" data-bs-toggle="offcanvas" data-bs-target="#offcanvasLeft">
                  <i class="fa-solid fa-loveseat"></i> <small>Book a Table</small>
                </a>
              </li>
            </ul>
          </div>
          <div className='text-white' data-bs-toggle="offcanvas" data-bs-target="#offcanvasRight" >
            <i class="bi bi-bag"></i>

          </div>
          <i class="bi bi-person"></i>
        </div>
      </div>










      <Biriyani addToCart={addToCart} />
      <Food addToCart={addToCart} />
      <Curry addToCart={addToCart} />
      <Juice addToCart={addToCart} />
      <Welcome />
      <Table addBooking={(booking) => settablebooking(prev => [...prev, booking])} />
      <Footer />
    </div>
  )
}

export default home
