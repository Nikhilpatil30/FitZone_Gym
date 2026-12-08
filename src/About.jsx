import { FaDumbbell, FaRunning, FaWeight } from "react-icons/fa";

function About() {
  return (
    <>
      <div style={{ backgroundColor: "#1F2937", color: "white" }}> 
      <div className="container-fluid bg-dark text-white text-center py-5">
        <h1 className="text-warning display-4 fw-bold">
          About FitZone Gym
        </h1>

        <p className="lead mt-3">
          Transform Your Body, Transform Your Life!
        </p>
      </div>

      
      <div className="container py-5">
        <div className="row align-items-center">

          <div className="col-md-6 mb-4">
            <h2 className="fw-bold text-danger">
              Who We Are
            </h2>

            <p className="mt-3">
              FitZone Gym is a fitness center dedicated to helping people
              achieve their fitness goals. We provide a friendly environment,
              modern equipment and professional trainers.
            </p>

            <p>
              Whether you want to build muscles, lose weight or stay healthy,
              FitZone Gym is the perfect place to start your fitness journey.
            </p>
          </div>

          <div className="col-md-6 p-3 text-center">
          <img
            src="/img/gym5.jpg"
            className="rounded shadow"
            alt="FitZone Gym"
            style={{
              width: "350px",
              height: "350px",
              objectFit: "cover",
            }}
          />
        </div>

        </div>
      </div>

   
      <div className="container py-4">
        <h2 className="text-center fw-bold mb-4 text-danger">
          Our Services
        </h2>

        <div className="row text-center">

          <div className="col-md-4 mb-3">
            <div className="card shadow p-4 h-100">
              <h2><FaWeight className="text-Dark" /></h2>
              <h4>Weight Training</h4>
              <p>Build strength and muscles with modern equipment.</p>
            </div>
          </div>

          <div className="col-md-4 mb-3">
            <div className="card shadow p-4 h-100">
              <h2><FaRunning className="text-Dark" /></h2>
              <h4>Cardio Training</h4>
              <p>Improve your stamina and overall fitness.</p>
            </div>
          </div>

          <div className="col-md-4 mb-3">
            <div className="card shadow p-4 h-100">
              <h2><FaDumbbell className="text-Dark" /></h2>
              <h4>Personal Training</h4>
              <p>Get personal guidance from professional trainers.</p>
            </div>
          </div>

        </div>
      </div>

      {/* Gallery Section - 2 Images */}
      <div className="container py-5">
        <h2 className="text-center fw-bold mb-4 text-danger">
          Inside FitZone
        </h2>

        <div className="row">

          <div className="col-md-6 mb-4">
            <img
              src="/img/gym1.jpg"
              className="img-fluid rounded shadow w-100"
              alt="FitZone Gym image 1"
              style={{ height: "350px", objectFit: "cover" }}
            />
          </div>

          <div className="col-md-6 mb-4">
            <img
              src="/img/gym4.jpg"
              className="img-fluid rounded shadow w-100"
              alt="FitZone Gym image 2"
              style={{ height: "350px", objectFit: "cover" }}
            />
          </div>

        </div>
      </div>

      {/* Our Achievements Section */}
      <div className="container-fluid bg-dark text-white py-5">
        <div className="container">
          <h2 className="text-center fw-bold text-warning mb-2">
            Our Achievements
          </h2>
          <p className="text-center mb-5">
            Numbers that show our commitment to your fitness
          </p>

          <div className="row text-center">

            <div className="col-6 col-md-3 mb-4">
              <h1 className="display-3 fw-bold text-warning">500+</h1>
              <h5>Happy Members</h5>
            </div>

            <div className="col-6 col-md-3 mb-4">
              <h1 className="display-3 fw-bold text-warning">10+</h1>
              <h5>Expert Trainers</h5>
            </div>

            <div className="col-6 col-md-3 mb-4">
              <h1 className="display-3 fw-bold text-warning">20+</h1>
              <h5>Workout Programs</h5>
            </div>

            <div className="col-6 col-md-3 mb-4">
              <h1 className="display-3 fw-bold text-warning">5+</h1>
              <h5>Years Experience</h5>
            </div>

          </div>
        </div>
      </div>

      </div>
    </>
  );
}

export default About;