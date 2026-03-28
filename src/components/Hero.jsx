import React from 'react';
import googlePlay from '../assets/imgi_8_googlePlay.84c90596.png';
import appStore from '../assets/imgi_9_appStore.5b02addd.png';
import cbnLogo from '../assets/imgi_48_cbn-logoce1bb8a4-8c3d-41.png';
import ndicLogo from '../assets/imgi_49_ndic-logo692f8635-19ab-46.png';
import heroImg from '../assets/imgi_10_GroupHero4d45664d-962a-45.png'

const Hero = () => {
  return (
    <div className='d-lg-flex align-items-center px-5 justify-content-between' style={{ backgroundColor: "#8B00FA", height: "100%", width: "100%" }}>
      <div className='d-flex flex-column gap-3'>
        <h1 className='text-white fw-bold' style={{ fontSize: "70px" }}>The Smarter Way <br /> to Bank is Here </h1>
        <h4 className='text-white fw-light'>Tools to help you pay, earn, save and <br />grow - all in one app</h4>
        <div className='d-flex gap-3'>
          <a href='#'><img src={googlePlay} className='img-fluid' style={{ width: '150px' }} alt="google playstore logo" /></a>
          <a href='#'><img src={appStore} className='img-fluid' style={{ width: '150px' }} alt="appstore logo" /></a>
        </div>
        <div className="d-flex gap-3">
          <div className="d-flex gap-3 align-items-center">
            <h5 className='text-light fw-light' style={{ fontSize: '10px' }}>Licensed by <br />the CBN</h5>
            <img src={cbnLogo} className='img-fluid' style={{ width: '30px', height: '40px' }} alt="" />
          </div>
          <div className="d-flex gap-3 align-items-center">
            <h5 className='text-light fw-light' style={{ fontSize: '10px' }}>Deposits <br />insured by</h5>
            <img src={ndicLogo} className='img-fluid' style={{ width: '60px', height: '25px' }} alt="" />
          </div>
        </div>
      </div>
      <img src={heroImg} className='img-fluid mx-5' style={{ width: '390px' }} alt="" />
    </div>
  )
}

export default Hero