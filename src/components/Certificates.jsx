import "../styles/Certificates.css";

function Certificates() {
  return (
    <section className="certificates" id="certificates">
      <h2 className="section-title">Certificates</h2>

      <div className="certificate-container">

        <div className="certificate-card">
          <h3>AWS Certified Cloud Practitioner (CLF-C02)</h3>
          <p>Udemy • Stephane Maarek</p>
        </div>

        <div className="certificate-card">
          <h3>Frontend Web Development</h3>
          <p>Infosys Springboard</p>
        </div>

        <div className="certificate-card">
          <h3>Full Stack Development Workshop</h3>
          <p>Edutou Skill Academy</p>
        </div>

        <div className="certificate-card">
          <h3>Operating System Basics</h3>
          <p>Cisco Networking Academy</p>
        </div>

      </div>
    </section>
  );
}

export default Certificates;