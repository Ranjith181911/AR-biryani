import { useState } from 'react';
import { Navbar, Nav, Offcanvas, Container, Button, Badge, Card, Row, Col } from 'react-bootstrap';
import { BiCart, BiUser } from 'react-icons/bi';
import { FaConciergeBell } from 'react-icons/fa';
import './App.css';
import Biryani from './biryani';
import Food from './food';
import Curry from './curry';
import Juice from './juice';
import Footer from './footer';
import Table from './Table1';
import Welcome from './welcome';

function Rehome() {
  const [showCart, setShowCart] = useState(false);
  const [showPayment, setShowPayment] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);
  const [cartItems, setCartItems] = useState([]);
  const [copiedCartItems, setCopiedCartItems] = useState([]);
  const [paymentTotal, setPaymentTotal] = useState(0);
  const [tableBookings, setTableBookings] = useState([]);
  const [showLoginModal, setShowLoginModal] = useState(false);
const [loginCallback, setLoginCallback] = useState(null);


  const addToCart = (item) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const increment = (id) => {
    setCartItems(prev =>
      prev.map(item => item.id === id ? { ...item, quantity: item.quantity + 1 } : item)
    );
  };

  const decrement = (id) => {
    setCartItems(prev =>
      prev.map(item => item.id === id && item.quantity > 1 ? { ...item, quantity: item.quantity - 1 } : item)
    );
  };

  const removeItem = (id) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const handleOrderNowClick = () => {
    setShowCart(false);
    setTimeout(() => {
      setCopiedCartItems(cartItems);
      setPaymentTotal(cartItems.reduce((total, item) => total + item.price * item.quantity, 0));
      setShowPayment(true);
      setCartItems([]);
    }, 400);
  };




  const handlePayNow =  () => {
    
   setShowPayment(false);
    setTimeout(() => {
    alert("Payment successful! 🎉");
     setCopiedCartItems([]);
  }, 300);
  
  };

  

  return (
    <>
      {/* Background Video */}
      <div className="video">
        <video autoPlay muted loop id="bgVideo">
          <source src="src/assets/photos/video.mp4" type="video/mp4" />
        </video>
        <div className="overlay-content text-white text-center">
          <h1>Welcome to AR BIRYANI</h1>
          <p>Deliciousness on every plate 🍽️</p>
        </div>
      </div>

      {/* Navbar */}
      <Navbar expand="lg" fixed="top" variant="dark" className="bg-transparent">
        <Container fluid>
          <Navbar.Brand className="fw-bold mx-auto text-white">AR BIRYANI</Navbar.Brand>
          <Navbar.Toggle onClick={() => setShowMobileMenu(true)} />
          <Navbar.Collapse className="justify-content-center d-none d-lg-flex">
            <Nav>
              <Nav.Link href="/home"><small>Home</small></Nav.Link>
              <Nav.Link href="#"><small>Menu</small></Nav.Link>
              <Nav.Link href='/Table1'><small>Book a Table</small></Nav.Link>
            </Nav>
          </Navbar.Collapse>
          <div className="d-flex align-items-center">
            <BiUser color="white" size={20} />

            <div className="mx-2 position-relative" onClick={() => setShowCart(true)} style={{ cursor: "pointer" }}>
              <BiCart color="white" size={20} />
              <Badge bg="dark" pill style={{ fontSize: "8px", position: 'absolute', top: -6, right: -8 }}>
                {cartItems.reduce((total, item) => total + item.quantity, 0)}
              </Badge>
            </div>
            <div onClick={() => setShowPayment(true)} style={{ cursor: "pointer" }}>
              <FaConciergeBell color="white" size={19} />
            </div>
          </div>
        </Container>
      </Navbar>

      {/* Offcanvas - Cart */}
      <Offcanvas show={showCart} onHide={() => setShowCart(false)} placement="start">
        <Offcanvas.Header closeButton>
          <Offcanvas.Title>Welcome to AR BIRIYANI! 😋</Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body>
          <h5>Your Cart:</h5>
          {cartItems.length === 0 ? (
            <p>Your cart is empty.</p>
          ) : (
            <>
              {cartItems.map(item => (
                <Card key={item.id} className="m-1 text-center">
                  <Row className="g-0 align-items-center">
                    <Col xs={4}>
                      <img src={item.img} alt={item.name} className="img-fluid rounded" />
                    </Col>
                    <Col xs={8}>
                      <Card.Body>
                        <Card.Title>{item.name}</Card.Title>
                        <Card.Text>₹ {item.price}</Card.Text>
                        <div>
                          <Button size="sm" variant="outline-dark" onClick={() => decrement(item.id)}>-</Button>
                          <span className="mx-2">{item.quantity}</span>
                          <Button size="sm" variant="outline-dark" onClick={() => increment(item.id)}>+</Button>
                          <Button size="sm" variant="danger" onClick={() => removeItem(item.id)} className="mx-1">
                            <i className="bi bi-trash3"></i>
                          </Button>
                        </div>
                      </Card.Body>
                    </Col>
                  </Row>
                </Card>
              ))}
              <hr />
              <h6 className="text-end">Total: ₹ {cartItems.reduce((total, item) => total + item.price * item.quantity, 0)}</h6>
              <div className="text-center">
                <Button variant="success" onClick={handleOrderNowClick}>Order Now</Button>
              </div>
            </>
          )}
        </Offcanvas.Body>
      </Offcanvas>

      {/* Offcanvas - Payment */}
      <Offcanvas show={showPayment} onHide={() => setShowPayment(false)} placement="end">
        <Offcanvas.Header closeButton>
          <Offcanvas.Title>Click to Pay 😋</Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body className="text-center">
          {copiedCartItems.length ? (
            <>
              <h6 className="mt-3">🧾 Order Summary</h6>
              {copiedCartItems.map((item) => (
                <p key={item.id}>{item.name} x {item.quantity} — ₹ {item.price * item.quantity}</p>
              ))}
              <h5>Total: ₹ {paymentTotal}</h5>
              <Button
  variant="success"
  onClick={() => {
    
    setShowPayment(false);    
    setTimeout(() => {
      setShowLoginModal(true);
    }, 500); 
  }}
>
  Order Now
</Button>


            </>
          ) : (
            <p>Click cart to start order.</p>
          )}
        </Offcanvas.Body>
      </Offcanvas>

      {/* Mobile Menu */}
      <Offcanvas show={showMobileMenu} onHide={() => setShowMobileMenu(false)} placement="end">
        <Offcanvas.Header closeButton>
          <Offcanvas.Title>Menu</Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body>
          <Nav className="flex-column">
            <Nav.Link href="/home">Home</Nav.Link>
            <Nav.Link href="#">Menu</Nav.Link>
            <Nav.Link onClick={() => { setShowMobileMenu(false); setShowCart(true); }}>
              <i className="fa-solid fa-loveseat"></i> <small>Book a Table</small>
            </Nav.Link>
          </Nav>
        </Offcanvas.Body>
      </Offcanvas>




      {/* Login Modal */}
{showLoginModal && (
  <div className="" >
    <div className="modal d-block" tabIndex="" role="dialog">
      <div className="modal-dialog" role="document">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">Login</h5>
            <button type="button" className="btn-close" onClick={() => setShowLoginModal(false)}></button>
          </div>
          
  
  
  
  
  
  
            <div className="modal-footer d-flex jusitify-contant-center">
            <button
              type="button"
              className="btn btn-primary "
              onClick={() => {
                setLoggedIn(true);
                setShowLoginModal(false);
                // handleOrderNowClick(); 
              }}
            >
              Login & Order
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
)}




      {/* Other Components */}
      <Biryani addToCart={addToCart} />
      <Food addToCart={addToCart} />
      <Curry addToCart={addToCart} />
      <Juice addToCart={addToCart} />
      <Welcome />
      <Table addBooking={(booking) => setTableBookings(prev => [...prev, booking])} />
      <Footer />
    </>
  );
}

export default Rehome;
