import React from 'react';

const PalmPaySection = () => {
  // Custom styles for elements Bootstrap doesn't cover natively
  const customStyles = `
    @keyframes fadeInUp {
      from { opacity: 0; transform: translateY(30px); }
      to { opacity: 1; transform: translateY(0); }
    }

    @keyframes fadeInRight {
      from { opacity: 0; transform: translateX(50px); }
      to { opacity: 1; transform: translateX(0); }
    }

    .animate-text { animation: fadeInUp 0.8s ease forwards; }
    .animate-image { animation: fadeInRight 1s ease forwards; }

    .palmpay-purple { color: #310062; font-weight: 800; }
    .palmpay-accent { color: #7C3AED; font-weight: 700; }
    
    /* The specific yellow offset shadow from the image */
    .status-badge-custom {
      background-color: #9D00FF;
      color: white;
      padding: 1rem 2rem;
      font-weight: bold;
      display: inline-block;
      box-shadow: 8px 8px 0px #FFB800;
      transition: all 0.3s ease;
      cursor: default;
    }

    .status-badge-custom:hover {
      transform: translate(-4px, -4px);
      box-shadow: 12px 12px 0px #FFB800;
    }

    .rounded-40 { border-radius: 40px; }
    .rounded-60 { border-radius: 60px; }

    @media (max-width: 768px) {
      .display-3 { font-size: 2.8rem; }
    }
  `;

  return (
    <section className="py-5" style={{ backgroundColor: '#F8F9FF', overflow: 'hidden' }}>
      <style>{customStyles}</style>
      <div className="container py-lg-5">
        <div className="row align-items-center gy-5">
          
          {/* Text Content */}
          <div className="col-lg-6 order-2 order-lg-1 animate-text">
            <h1 className="display-3 mb-4 palmpay-purple">
              Stop paying to <br className="d-none d-md-block" /> send money
            </h1>
            
            <div className="mb-5">
              <p className="h4 text-secondary fw-normal mb-1">PalmPay gives you</p>
              <p className="h2 mb-0 palmpay-accent">
                unlimited free bank transfers
              </p>
              <p className="h5 text-muted fw-normal">– no daily limits, no hidden fees.</p>
            </div>

            <div className="mt-4">
              <div className="status-badge-custom fs-5">
                99.95% success rate within 10 seconds!
              </div>
            </div>
          </div>

          {/* Image Content */}
          <div className="col-lg-6 order-1 order-lg-2 animate-image">
            <div className="ps-lg-5">
              <img 
                src="https://images.unsplash.com/photo-1556742044-3c52d6e88c62?auto=format&fit=crop&q=80&w=1200" 
                alt="Happy PalmPay Users" 
                className="img-fluid rounded-40 rounded-lg-60 shadow-lg w-100 h-auto"
                style={{ objectFit: 'cover' }}
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default PalmPaySection;