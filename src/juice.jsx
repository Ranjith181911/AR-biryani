import React from 'react'

const juice = ({ addToCart }) => {
    const juice = [
        { id: 1, img: 'photos/juice/apple.jpeg', name: 'Apple', price: 50 },
        { id: 2, img: 'photos/juice/lemon.jpeg', name: 'Lemon', price: 40 },
        { id: 3, img: 'photos/juice/orange.jpeg', name: 'Orange', price: 50 },
        { id: 4, img: 'photos/juice/mojito.jpeg', name: 'Mojito', price: 40 },
        { id: 5, img: 'photos/juice/watermelon.jpeg', name: 'Watermelon', price: 50 },
        { id: 6, img: 'photos/juice/jigarthanda.jpg', name: 'Jigarthanda', price: 70 },
    ]

    const getButtonColor = (juiceName) => {
        switch (juiceName) {
            case 'Apple':
                return '#FF4C4C'; // Red shade
            case 'Lemon':
                return '#FFD700'; // Yellow shade
            case 'Orange':
                return '#FFA500'; // Orange shade
            case 'Mojito':
                return '#32CD32'; // Lime green
            case 'Watermelon':
                return '#FF69B4'; // Pink shade
            case 'Jigarthanda' :
                return'#C4A484';    
            default:
                return '#FFA500'; // Default orange
        }
    }
    return (
        <div>
            {/* <div className="container-fluid mt-5">
                <div className="container">
                <div className="row row-cols-2 row-cols-sm-2 row-cols-md-5">
                    {juice.map((j) => (
                        <div className="col mb-4" key={j.id}>
                            <div className='card '>
                                <img src={j.img} alt={j.name} className='card-img-top' />

                            </div>
                            <div className='card-body text-center'>
                                <h5>{j.name}</h5>
                                <p>Rs.{j.price}</p>
                                <div >
                                    
                                    <button
                                        style={{
                                            padding: '8px 16px',
                                            backgroundColor: "#FFA500",
                                            color: 'white',
                                            border: 'none',
                                            borderRadius: '5px',
                                            fontWeight: 'bold',
                                            letterSpacing: '1px',
                                            transition: 'background-color 0.3s',
                                        }}
                                        onMouseOver={e => e.target.style.backgroundColor = '#FF7F50'}  // Coral color
                                        onMouseOut={e => e.target.style.backgroundColor = '#FFA500'}   // Orange
                                    >
                                        Add to cart
                                    </button>
                                </div>
                            </div>

                        </div>
                    ))}
                </div>
                </div>
            </div> */}
            <div>
                {/* <img src="photos/juice/jigarthanda.jpg" alt="phot" className='img-fluid' /> */}
            </div>
            <div>
            <div className="container-fluid mt-5" style={{ backgroundColor: '#FFF9E6' }}>
                <div className="container">
                    <h1 className="text-center mb-4" style={{ fontFamily: 'Poppins, sans-serif' }}>Our Fresh Juices</h1>
                    <div className="row row-cols-2 row-cols-lg-3  row-cols-sm-2 g-4">
                        {juice.map((j) => (
                            <div className="col" key={j.id}>
                                <div className="card" style={{ borderRadius: "10px", boxShadow: "0 4px 8px rgba(0,0,0,0.1)" }}>
                                    <img src={j.img} className="card-img-top" alt={j.name} style={{ borderTopLeftRadius: "10px", borderTopRightRadius: "10px" }} />
                                    <div className="card-body text-center">
                                        <h5 style={{ fontFamily: 'Poppins, sans-serif' }}>{j.name}</h5>
                                        <p style={{ fontStyle: 'italic' }}>₹{j.price}</p>
                                        <button
                                            onClick={() => addToCart(j)}
                                            style={{
                                                backgroundColor: getButtonColor(j.name),
                                                color: "white",
                                                padding: "8px 16px",
                                                border: "none",
                                                borderRadius: "8px",
                                                fontWeight: "bold",
                                                transition: "0.3s",
                                                cursor: "pointer",
                                            }}
                                            onMouseOver={(e) => e.target.style.filter = "brightness(90%)"}
                                            onMouseOut={(e) => e.target.style.filter = "brightness(100%)"}
                                        >
                                            Add to cart
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    


        </div>
    )
}

export default juice
