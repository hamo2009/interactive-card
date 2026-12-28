
import "../styles/Cards.css";

function Cards({ values }) {
  return (
    <section className="cards-section">
      <div className="cards">

        <div className="card-front">
          <img
            src="/images/bg-card-front.png"
            alt=""
            className="card-background"
          />

          <div className="card-front-content">
            <img
              src="/images/card-logo.svg"
              alt="Card logo"
              className="card-logo"
            />

            <p className="card-number">
              {values.number || "0000 0000 0000 0000"}
            </p>

            <div className="card-details">
              <p>{values.name || "JANE APPLESEED"}</p>

              <span>
                {values.month || "00"}/{values.year || "00"}
              </span>
            </div>
          </div>
        </div>

        <div className="card-back">
          <img
            src="/images/bg-card-back.png"
            alt=""
            className="card-background"
          />

          <span>{values.cvc || "000"}</span>
        </div>

      </div>
    </section>
  );
}

export default Cards;
