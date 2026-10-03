import { VALUES } from "../data/site";

function Values() {
  return (
    <section className="values">
      <div className="inner-container">
        <h2>
          Apportez de la valeur à votre chaine <br />
          d’approvisionnement
        </h2>
        <div className="value-section">
          {VALUES.map((value) => (
            <div className="value-container" key={value.title}>
              <img src={value.image} alt="" />
              <div className="value-content">
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Values;
