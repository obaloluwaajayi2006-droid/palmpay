import React from 'react';
import '../FeatureSection.css';
import featureImg from '../assets/imgi_12_skatedc7a5674-a34a-4e.png'

const featureCards = [
  {
    id: 1,
    title: 'Unlimited Free Transfers',
    description: 'Fast, free & reliable transfers to other PalmPay users and banks',
  },
  {
    id: 2,
    title: 'Up to 20% Savings Interest',
    description: 'Earn interest daily, withdraw anytime',
  },
  {
    id: 3,
    title: 'Cashback on bills & more',
    description: 'Get rewarded for your everyday spending',
  },
];

const FeatureSection = () => {
  return (
    <div className="container-fluid  feature-section-bg">
      <div className="container py-lg-5">
        <div className="text-center pb-lg-4">
          <h1 className="display-5 palmpay-heading px-3 mb-2">
            Built For People Going Places
          </h1>
          <p className="h5 palmpay-subheading">
            Earn more, save smarter, and level up your life
          </p>
        </div>
        <div className="row align-items-center gx-5">

          <div className="col-lg-6 col-12 d-flex flex-column gap-4 justify-content-center">
            {featureCards.map((card) => (
              <div key={card.id} className="card info-card-custom position-relative shadow-sm">
                <div className="card-body p-0">
                  <h5 className="card-title text-center text-lg-start">{card.title}</h5>
                  <p className="card-text text-center text-lg-start mb-0">{card.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="col-lg-6 col-12 d-flex justify-content-center justify-content-lg-end mt-5 mt-lg-0 hero-image-container">
            <img
              src={featureImg}
              alt="Person holding a large, colorful creative credit card"
              className="img-fluid"
              style={{ maxHeight: '80vh' }} // Prevent it from being too large on small screens
            />
          </div>

        </div>
      </div>
    </div>
  );
};

export default FeatureSection;