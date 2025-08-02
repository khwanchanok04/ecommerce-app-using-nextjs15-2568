import React from 'react'

export default function Service() {
  return (
    <div>
        <>
  <header>
    <div className="header-top-bar">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6">
            <ul className="top-bar-info list-inline-item pl-0 mb-0">
              <li className="list-inline-item">
                <a href="mailto:support@gmail.com">
                  <i className="icofont-support-faq mr-2" />
                  support@novena.com
                </a>
              </li>
              <li className="list-inline-item">
                <i className="icofont-location-pin mr-2" />
                Address Ta-134/A, New York, USA{" "}
              </li>
            </ul>
          </div>
          <div className="col-lg-6">
            <div className="text-lg-right top-right-bar mt-2 mt-lg-0">
              <a href="tel:+23-345-67890">
                <span>Call Now : </span>
                <span className="h4">823-4565-13456</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
    <nav className="navbar navbar-expand-lg navigation" id="navbar">
      <div className="container">
        <a className="navbar-brand" href="index.html">
          <img src="images/logo.png" alt="" className="img-fluid" />
        </a>
        <button
          className="navbar-toggler collapsed"
          type="button"
          data-toggle="collapse"
          data-target="#navbarmain"
          aria-controls="navbarmain"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="icofont-navigation-menu" />
        </button>
        <div className="collapse navbar-collapse" id="navbarmain">
          <ul className="navbar-nav ml-auto">
            <li className="nav-item active">
              <a className="nav-link" href="index.html">
                Home
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="about.html">
                About
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="service.html">
                Services
              </a>
            </li>
            <li className="nav-item dropdown">
              <a
                className="nav-link dropdown-toggle"
                href="department.html"
                id="dropdown02"
                data-toggle="dropdown"
                aria-haspopup="true"
                aria-expanded="false"
              >
                Department <i className="icofont-thin-down" />
              </a>
              <ul className="dropdown-menu" aria-labelledby="dropdown02">
                <li>
                  <a className="dropdown-item" href="department.html">
                    Departments
                  </a>
                </li>
                <li>
                  <a className="dropdown-item" href="department-single.html">
                    Department Single
                  </a>
                </li>
              </ul>
            </li>
            <li className="nav-item dropdown">
              <a
                className="nav-link dropdown-toggle"
                href="doctor.html"
                id="dropdown03"
                data-toggle="dropdown"
                aria-haspopup="true"
                aria-expanded="false"
              >
                Doctors <i className="icofont-thin-down" />
              </a>
              <ul className="dropdown-menu" aria-labelledby="dropdown03">
                <li>
                  <a className="dropdown-item" href="doctor.html">
                    Doctors
                  </a>
                </li>
                <li>
                  <a className="dropdown-item" href="doctor-single.html">
                    Doctor Single
                  </a>
                </li>
                <li>
                  <a className="dropdown-item" href="appoinment.html">
                    Appoinment
                  </a>
                </li>
              </ul>
            </li>
            <li className="nav-item dropdown">
              <a
                className="nav-link dropdown-toggle"
                href="blog-sidebar.html"
                id="dropdown05"
                data-toggle="dropdown"
                aria-haspopup="true"
                aria-expanded="false"
              >
                Blog <i className="icofont-thin-down" />
              </a>
              <ul className="dropdown-menu" aria-labelledby="dropdown05">
                <li>
                  <a className="dropdown-item" href="blog-sidebar.html">
                    Blog with Sidebar
                  </a>
                </li>
                <li>
                  <a className="dropdown-item" href="blog-single.html">
                    Blog Single
                  </a>
                </li>
              </ul>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="contact.html">
                Contact
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  </header>
  <section className="page-title bg-1">
    <div className="overlay" />
    <div className="container">
      <div className="row">
        <div className="col-md-12">
          <div className="block text-center">
            <span className="text-white">Our services</span>
            <h1 className="text-capitalize mb-5 text-lg">What We Do</h1>
            {/* <ul class="list-inline breadcumb-nav">
      <li class="list-inline-item"><a href="index.html" class="text-white">Home</a></li>
      <li class="list-inline-item"><span class="text-white">/</span></li>
      <li class="list-inline-item"><a href="#" class="text-white-50">Our services</a></li>
    </ul> */}
          </div>
        </div>
      </div>
    </div>
  </section>
  <section className="section service-2">
    <div className="container">
      <div className="row">
        <div className="col-lg-4 col-md-6 col-sm-6">
          <div className="service-block mb-5">
            <img
              src="images/service/service-1.jpg"
              alt=""
              className="img-fluid"
            />
            <div className="content">
              <h4 className="mt-4 mb-2 title-color">Child care</h4>
              <p className="mb-4">
                Saepe nulla praesentium eaque omnis perferendis a doloremque.
              </p>
            </div>
          </div>
        </div>
        <div className="col-lg-4 col-md-6 col-sm-6">
          <div className="service-block mb-5">
            <img
              src="images/service/service-2.jpg"
              alt=""
              className="img-fluid"
            />
            <div className="content">
              <h4 className="mt-4 mb-2  title-color">Personal Care</h4>
              <p className="mb-4">
                Saepe nulla praesentium eaque omnis perferendis a doloremque.
              </p>
            </div>
          </div>
        </div>
        <div className="col-lg-4 col-md-6 col-sm-6">
          <div className="service-block mb-5">
            <img
              src="images/service/service-3.jpg"
              alt=""
              className="img-fluid"
            />
            <div className="content">
              <h4 className="mt-4 mb-2 title-color">CT scan</h4>
              <p className="mb-4">
                Saepe nulla praesentium eaque omnis perferendis a doloremque.
              </p>
            </div>
          </div>
        </div>
        <div className="col-lg-4 col-md-6 col-sm-6">
          <div className="service-block mb-5 mb-lg-0">
            <img
              src="images/service/service-4.jpg"
              alt=""
              className="img-fluid"
            />
            <div className="content">
              <h4 className="mt-4 mb-2 title-color">Joint replacement</h4>
              <p className="mb-4">
                Saepe nulla praesentium eaque omnis perferendis a doloremque.
              </p>
            </div>
          </div>
        </div>
        <div className="col-lg-4 col-md-6 col-sm-6">
          <div className="service-block mb-5 mb-lg-0">
            <img
              src="images/service/service-6.jpg"
              alt=""
              className="img-fluid"
            />
            <div className="content">
              <h4 className="mt-4 mb-2 title-color">
                Examination &amp; Diagnosis
              </h4>
              <p className="mb-4">
                Saepe nulla praesentium eaque omnis perferendis a doloremque.
              </p>
            </div>
          </div>
        </div>
        <div className="col-lg-4 col-md-6 col-sm-6">
          <div className="service-block mb-5 mb-lg-0">
            <img
              src="images/service/service-8.jpg"
              alt=""
              className="img-fluid"
            />
            <div className="content">
              <h4 className="mt-4 mb-2 title-color">Alzheimer's disease</h4>
              <p className="mb-4">
                Saepe nulla praesentium eaque omnis perferendis a doloremque.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</>

    </div>
  )
}
