import { Link } from "react-router-dom";
import { services } from "../data/services";

const Services = () => {
  return (
    <main className="page">
      {/* Top big heading + paragraph, Affnads style */}
      <section className="section-block">
        <h1 className="section-title">Services</h1>
        <p
          style={{
            textAlign: "center",
            maxWidth: "900px",
            margin: "0 auto"
          }}
        >
          We specialize in providing comprehensive digital marketing and
          advertising solutions that drive real results. Our expert team is
          dedicated to helping businesses like yours increase their online
          presence, boost visibility and achieve their marketing goals.
          Explore our range of services tailored to meet your specific needs.
        </p>
      </section>

      {/* Neeche individual service boxes */}
      <section className="section-block">
        <div className="service-grid">
          {services.map((service) => (
            <div key={service.id} className="card">
              <h3>{service.name}</h3>
              <p>{service.short}</p>

              <Link
                to={`/services/${service.id}`}
                className="btn-outline"
              >
                View details
              </Link>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
};

export default Services;
