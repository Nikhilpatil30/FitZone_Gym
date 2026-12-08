import { FaCheck, FaDumbbell, FaFire, FaStar, FaTimes } from "react-icons/fa";

function Home() {
  return (
    <>
      <div style={{ backgroundColor: "#1F2937", color: "white" }}>

       
        <div
          className="container-fluid text-white text-center py-5"
          style={{
            backgroundImage:
              'linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url("/img/gym3.jpg")',
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
            minHeight: "500px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <h1 className="display-3 fw-bold text-warning">
            Welcome to FitZone Gym
          </h1>

          <h3 className="mt-3">
            Build Your Body, Build Your Confidence
          </h3>

          <p className="lead mt-3">
            Start your fitness journey with us. Stay fit, stay healthy!
          </p>

          <button className="btn btn-warning btn-lg mt-3">
            Join Now
          </button>
        </div>

        {/* Why Choose FitZone */}
        <div className="container py-5">

          <h2 className="text-center fw-bold text-warning mb-4">
            Why Choose FitZone?
          </h2>

          <div className="row text-center">

            <div className="col-md-4 mb-3">
              <div className="card shadow p-4 h-100"
                style={{ backgroundColor: "#374151", color: "white" }}>
                <h3><FaDumbbell className="text-warning" /></h3>
                <h4 className="text-warning">Best Equipment</h4>
                <p>Modern gym equipment for your daily workout.</p>
              </div>
            </div>

            <div className="col-md-4 mb-3">
              <div className="card shadow p-4 h-100"
                style={{ backgroundColor: "#374151", color: "white" }}>
                <h3>🏋️</h3>
                <h4 className="text-warning">Expert Trainers</h4>
                <p>Professional trainers to guide your fitness journey.</p>
              </div>
            </div>

            <div className="col-md-4 mb-3">
              <div className="card shadow p-4 h-100"
                style={{ backgroundColor: "#374151", color: "white" }}>
                <h3><FaFire className="text-warning" /></h3>
                <h4 className="text-warning">Fitness Programs</h4>
                <p>Special workout plans for your fitness goals.</p>
              </div>
            </div>

          </div>
        </div>

        {/* Membership Plans */}
        <div className="container-fluid py-5"
          style={{ backgroundColor: "#111827" }}>

          <div className="container">

            <h2 className="text-center fw-bold text-warning mb-2">
              Our Membership Plans
            </h2>

            <p className="text-center text-light mb-5">
              Choose the plan that fits your fitness goals
            </p>

            <div className="row text-center align-items-center">

              {/* Basic Plan */}
              <div className="col-md-4 mb-4">
                <div className="card shadow h-100"
                  style={{ backgroundColor: "#374151", color: "white" }}>

                  <div className="card-header bg-dark text-white py-3">
                    <h4 className="mb-0">Basic</h4>
                  </div>

                  <div className="card-body p-4">
                    <h1 className="fw-bold">
                      ₹999<small className="fs-6 text-light">/month</small>
                    </h1>

                    <ul className="list-unstyled mt-4 mb-4">
                      <li className="mb-2"><FaCheck className="text-success" /> Access to gym equipment</li>
                      <li className="mb-2"><FaCheck className="text-success" /> Locker facility</li>
                      <li className="mb-2"><FaCheck className="text-success" /> Open gym hours</li>
                      <li className="mb-2"><FaTimes className="text-danger" /> Personal trainer</li>
                      <li className="mb-2"><FaTimes className="text-danger" /> Diet plan</li>
                    </ul>

                    <button className="btn btn-outline-warning btn-lg w-100">
                      Choose Basic
                    </button>
                  </div>
                </div>
              </div>

              {/* Standard Plan */}
              <div className="col-md-4 mb-4">
                <div className="card shadow-lg h-100 border-warning border-3"
                  style={{ backgroundColor: "#374151", color: "white" }}>

                  <div className="card-header bg-warning text-dark py-3">
                    <h4 className="mb-0 fw-bold">Standard <FaStar className="text-Warning" /></h4>
                    <small>Most Popular</small>
                  </div>

                  <div className="card-body p-4">
                    <h1 className="fw-bold">
                      ₹1,999<small className="fs-6 text-light">/month</small>
                    </h1>

                    <ul className="list-unstyled mt-4 mb-4">
                      <li className="mb-2"> <FaCheck className="text-success" /> Access to gym equipment</li>
                      <li className="mb-2"><FaCheck className="text-success" /> Locker facility</li>
                      <li className="mb-2"><FaCheck className="text-success" /> Group fitness classes</li>
                      <li className="mb-2"><FaCheck className="text-success" /> Basic diet plan</li>
                      <li className="mb-2"><FaTimes className="text-danger" /> Personal trainer</li>
                    </ul>

                    <button className="btn btn-warning btn-lg w-100">
                      Choose Standard
                    </button>
                  </div>
                </div>
              </div>

              {/* Premium Plan */}
              <div className="col-md-4 mb-4">
                <div className="card shadow h-100"
                  style={{ backgroundColor: "#374151", color: "white" }}>

                  <div className="card-header bg-dark text-white py-3">
                    <h4 className="mb-0">Premium</h4>
                  </div>

                  <div className="card-body p-4">
                    <h1 className="fw-bold">
                      ₹3,499<small className="fs-6 text-light">/month</small>
                    </h1>

                    <ul className="list-unstyled mt-4 mb-4">
                      <li className="mb-2"><FaCheck className="text-success" /> Access to gym equipment</li>
                      <li className="mb-2"><FaCheck className="text-success" /> Locker facility</li>
                      <li className="mb-2"><FaCheck className="text-success" /> Unlimited group classes</li>
                      <li className="mb-2"><FaCheck className="text-success" /> Personal trainer</li>
                      <li className="mb-2"><FaCheck className="text-success" /> Customized diet plan</li>
                    </ul>

                    <button className="btn btn-outline-warning btn-lg w-100">
                      Choose Premium
                    </button>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>

      </div>
    </>
  );
}

export default Home;
