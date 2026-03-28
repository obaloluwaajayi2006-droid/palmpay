import React from 'react';
import palmpayLogo from '../assets/imgi_20_logo.e481427a.png'

const Navbar = () => {
  return (
    <>
      <nav className="navbar navbar-expand-lg bg-body-light px-5">
        <div className="container-fluid">
          <a className="navbar-brand fw-semibold" href="#"><img src={palmpayLogo} className='img-fluid' style={{ width: '135px' }} alt="palmpay logo" /></a>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0 mx-auto gap-5">
              <li className="nav-item dropdown">
                <a className="nav-link active fw-semibold" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                  Company
                </a>
                <ul className="dropdown-menu">
                  <li><a className="dropdown-item" href="#">About</a></li>
                  <li><a className="dropdown-item" href="#">Contact</a></li>
                  <li><a className="dropdown-item" href="#">Careers</a></li>
                </ul>
              </li>
              <li className="nav-item">
                <a className="nav-link active fw-semibold" href='#' aria-disabled="false">Personal</a>
              </li>
              <li className="nav-item">
                <a className="nav-link active fw-semibold" href='#' aria-disabled="false">Business</a>
              </li>
              <li className="nav-item">
                <a className="nav-link active fw-semibold" href='#' aria-disabled="false">Impact</a>
              </li>
              <li className="nav-item">
                <a className="nav-link active fw-semibold" href='#' aria-disabled="false">Newsroom</a>
              </li>
            </ul>
            <button className='rounded-pill px-3 py-1 border-0 text-light fw-semibold' style={{ backgroundColor: "#6D46DB" }}>Log In</button>
            <ul>
              <li className="nav-item dropdown" style={{ listStyle: "none" }}>
                <button className="nav-link active fw-semibold mt-3 px-5 py-1 rounded-pill mx-0" style={{ backgroundColor: "#f6f6fa", fontSize: "14px" }} role="button" data-bs-toggle="dropdown" aria-expanded="false">
                  Nigeria
                </button>
                <ul className="dropdown-menu">
                  <li><a className="dropdown-item" href="#">About</a></li>
                  <li><a className="dropdown-item" href="#">Contact</a></li>
                  <li><a className="dropdown-item" href="#">Careers</a></li>
                </ul>
              </li>
            </ul>
          </div>
        </div>
      </nav >
    </>
  )
}

export default Navbar