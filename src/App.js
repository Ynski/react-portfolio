import React, { useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import './App.css';

function App() {
  useEffect(() => {
    const projectCards = document.querySelectorAll(".project-card");
    const portfolioSection = document.getElementById("portfolio");

    const backgroundColors = [
      "#ffe6e6", // EasyEats
      "#e6f7ff", // JustCre Sinsay
      "#e6ffe6", // Room Makeover
    ];

    projectCards.forEach((card, index) => {
      card.addEventListener("mouseenter", () => {
        portfolioSection.style.backgroundColor = backgroundColors[index];
      });

      card.addEventListener("mouseleave", () => {
        portfolioSection.style.backgroundColor = "#d3d3d3";
      });
    });
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you for reaching out! We will get back to you soon.");
  };

  return (
    <div style={{ backgroundColor: "#d3d3d3" }}>
      {/* Navigation Bar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container">
          <a className="navbar-brand" href="#">
            My Portfolio
          </a>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <a className="nav-link" href="#portfolio">
                  Portfolio
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#contact">
                  Contact
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Portfolio Section */}
      <section
        id="portfolio"
        className="portfolio-section"
        style={{ padding: "60px 0" }}
      >
        <div className="container">
          <h2 className="text-center mb-5">My Projects</h2>
          <div className="row g-4">
            {/* Project 1 */}
            <div className="col-md-4">
              <div className="card project-card">
                <img src="/easyeats-overview.png" className="card-img-top project-image" alt="EasyEats" />
                <div className="card-body">
                  <h5 className="card-title project-title">EasyEats</h5>
                  <p className="card-text">
                    An innovative canteen pre-order system for LaSallians.
                  </p>
                  <button
                    className="btn btn-primary"
                    data-bs-toggle="modal"
                    data-bs-target="#projectModal1"
                  >
                    More Details
                  </button>
                </div>
              </div>
            </div>

            {/* Project 2 */}
            <div className="col-md-4">
              <div className="card project-card">
                <img src="/Justcre-overview.png" className="card-img-top project-image" alt="JustCre Sinsay" />
                <div className="card-body">
                  <h5 className="card-title project-title">JustCre Sinsay</h5>
                  <p className="card-text">
                    Class-led initiative aimed at giving back to the community.
                  </p>
                  <button
                    className="btn btn-primary"
                    data-bs-toggle="modal"
                    data-bs-target="#projectModal2"
                  >
                    More Details
                  </button>
                </div>
              </div>
            </div>

            {/* Project 3 */}
            <div className="col-md-4">
              <div className="card project-card">
                <img src="/loft.jpeg" className="card-img-top project-image" alt="Room Makeover" />
                <div className="card-body">
                  <h5 className="card-title project-title">Room Makeover</h5>
                  <p className="card-text">
                    We transformed our apartment loft into a cozy home.
                  </p>
                  <button
                    className="btn btn-primary"
                    data-bs-toggle="modal"
                    data-bs-target="#projectModal3"
                  >
                    More Details
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section id="contact" className="p-5" style={{ backgroundColor: "#d3d3d3" }}>
        <div className="container">
          <h2 className="text-center mb-4">Contact Me</h2>
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label htmlFor="name" className="form-label">
                Name
              </label>
              <input type="text" className="form-control" id="name" required />
            </div>
            <div className="mb-3">
              <label htmlFor="email" className="form-label">
                Email
              </label>
              <input type="email" className="form-control" id="email" required />
            </div>
            <div className="mb-3">
              <label htmlFor="message" className="form-label">
                Message
              </label>
              <textarea className="form-control" id="message" rows="4"></textarea>
            </div>
            <button type="submit" className="btn btn-success">
              Submit
            </button>
          </form>
        </div>
      </section>

      {/* Modals */}
      <div className="modal fade" id="projectModal1" tabIndex="-1">
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">EasyEats Project</h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
            </div>
            <div className="modal-body">
              <p>
                EasyEats is a campus solution to reduce canteen waiting times by
                allowing students to pre-order meals, access menus, and get updates.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="modal fade" id="projectModal2" tabIndex="-1">
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">Justcre Sinsay</h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
            </div>
            <div className="modal-body">
              <p>
                "JustCre Sinsay muna" was a class initiative to give back through
                donation drives, volunteering, and community projects.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="modal fade" id="projectModal3" tabIndex="-1">
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">Room Makeover</h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
            </div>
            <div className="modal-body">
              <p>
                My friends and I redesigned our loft with better lighting, decor, and
                storage to make it more cozy and functional.
              </p>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .project-card:hover {
          transform: scale(1.05);
          transition: transform 0.3s ease;
        }
        /* Smooth color transition for the portfolio section */
        #portfolio {
          background-color: #d3d3d3;
          transition: background-color 0.6s ease;
        }
      `}</style>
    </div>
  );
}

export default App;