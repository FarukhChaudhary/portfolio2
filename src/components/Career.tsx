import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          Education <span>&</span>
          <br /> Highlights
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Computer Engineering</h4>
                <h5>K. K. Wagh Institute of Engineering Education & Research</h5>
              </div>
              <h3>2024 - Now</h3>
            </div>
            <p>
              Second-year Computer Engineering student. Active member of M.I.B.C.S. club.
              Participated in PCCOE International Grand Challenge Hackathon (IndraDhanu)
              and Eureka Arena 2.0 (BarterX Idea).
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>HSC</h4>
                <h5>Global Public School & Junior College, Nashik</h5>
              </div>
              <h3>2021 - 23</h3>
            </div>
            <p>
              Completed Higher Secondary Education with a focus on core subjects.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Schooling</h4>
                <h5>St. Francis High School, Nashik</h5>
              </div>
              <h3>2010 - 21</h3>
            </div>
            <p>
              Completed primary and secondary education with a strong academic foundation.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
