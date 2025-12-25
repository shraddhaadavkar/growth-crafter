import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { services } from "../data/services";

const ServiceDetail = () => {
  const { id } = useParams();
  const service = services.find((s) => s.id === id);

  // Modal ke liye state
  const [activeImage, setActiveImage] = useState(null);

  if (!service) {
    return (
      <main className="page">
        <h1 className="section-title">Service not found</h1>
        <div style={{ textAlign: "center", marginTop: "16px" }}>
          <Link to="/#services" className="btn-outline">
            ← Back to Services
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="page">
      <section className="section-block">
        <h1 className="section-title">{service.name}</h1>
        <p
          style={{
            maxWidth: "900px",
            margin: "0 auto",
            textAlign: "center"
          }}
        >
          {service.description}
        </p>
      </section>

      {service.images && service.images.length > 0 && (
        <section className="section-block">
          <div className="detail-images">
            {service.images.map((src, index) => (
              <img
                key={index}
                src={src}
                alt={`${service.name} ${index + 1}`}
                onClick={() => setActiveImage(src)}
                style={{ cursor: "pointer" }}
              />
            ))}
          </div>
        </section>
      )}


      <section className="section-block" style={{ textAlign: "center" }}>
        <Link to="/#services" className="btn-outline">
          ← Back to Services
        </Link>
      </section>

      {/* Modal / Lightbox */}
      {activeImage && (
        <div
          className="image-modal-backdrop"
          onClick={() => setActiveImage(null)}
        >
          <div
            className="image-modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="image-modal-close"
              onClick={() => setActiveImage(null)}
            >
              ✕
            </button>
            <img src={activeImage} alt="Preview" />
          </div>
        </div>
      )}

    </main>
  );
};

export default ServiceDetail;
