import React from 'react'

const footer = () => {
  return (
    <div>
      <div className='footer p-3'>
           <div className="container ">
            <div className="row row-cols-lg-4 row-cols-md-2 row-cols-sm-1 text-start">
                <div className=" mb-4">
                    <h6 className=' footer-heading fw-bold pb-2'> Useful Links</h6>
                    <div>
                        <p>Privacy Policy</p>
                        <p>Tears & Conditions</p>
                        <p>Promo Codes</p>
                        <p>Refund Policy</p>
                    </div>

                </div>

                <div className=' mb-4'>
                    <h6 className=' footer-heading fw-bold  pb-2'>Address </h6>
                    <address>
                       <p> Kalavasal to Palamedu road,</p>
                       <p> Near by RR Biryani shop,</p>
                       <p> 19,kalavasal,Madurai,</p>
                       <p> Tamilnadu-625 016.</p>

                    </address>

                </div>

                <div className=" mb-4">
                    <h6 className=" footer-heading fw-bold pb-2">Contact Us</h6>
                    <p><i className="bi bi-envelope-fill me-2"></i> AR biryani@gmail.com</p>
                    <p><i className="bi bi-telephone-fill me-2"></i> 9626757294</p>
        
                </div>

                <div className=' mb-4'>
                <h6 className=' footer-heading fw-bold pb-2'>Folow Us</h6>
                <div className="d-flex gap-3 mt-2">
                <i className="bi bi-facebook fs-4"></i>
                <i className="bi bi-instagram fs-4"></i>
                <i className="bi bi-youtube fs-4"></i>
        </div>
                </div>
            </div>
           </div>
      </div>
    </div>
  )
}

export default footer
