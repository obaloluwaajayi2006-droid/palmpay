import React from 'react'

const Hero = () => {
  return (
    <div className='d-lg-flex align-items-center gap-5 justify-content-center' style={{ backgroundColor: "#8B00FA", height: "90vh", width: "100%" }}>
      <div>
        <h1 className='text-white fw-bold' style={{ fontSize: "70px" }}>The Smarter Way <br /> to Bank is Here </h1>
        <h4 className='text-white fw-light'>Tools to help you pay, earn, save and <br />grow - all in one app</h4>
        <div className='d-flex gap-2'>
          <div className='bg-light rounded-4' style={{ width: "150px", height: "50px" }}></div>
          <div className='bg-light rounded-4' style={{ width: "150px", height: "50px" }}></div>
        </div>
      </div>
    </div>
  )
}

export default Hero