import { Rating } from "@mantine/core";
import AliceCarousel from "react-alice-carousel";
import { BsQuote } from "react-icons/bs";
import { TESTIMONIALS } from "../data/site";

const items = TESTIMONIALS.map((testimonial) => (
  <div className="testimony" key={testimonial.name}>
    <div className="testimony-main-container">
      <div className="testimony-header">
        <div className="testimony-header-content">
          <img src={testimonial.image} alt="" />
          <div className="testimony-title">
            <h6>{testimonial.name}</h6>
            <p>{testimonial.role}</p>
          </div>
        </div>
        <span>
          <BsQuote color="#ffffff" size={32} />
        </span>
      </div>
      <p>{testimonial.quote}</p>
      <div className="stars">
        <Rating value={5} size="lg" readOnly />
      </div>
    </div>
  </div>
));

function Testimonies() {
  return (
    <section className="testimonies">
      <div className="inner-container">
        <div className="testi-header">
          <div className="testi-title">
            <span>Témoignages</span>
            <h4>Ce que disent nos clients</h4>
          </div>
          <div className="testi-action"></div>
        </div>
        <div className="testi-monies">
          <AliceCarousel
            mouseTracking
            items={items}
            infinite={true}
            responsive={{
              0: { items: 1 },
              1140: {
                items: 3,
                itemsFit: "contain",
              },
            }}
            disableDotsControls
          />
        </div>
      </div>
    </section>
  );
}

export default Testimonies;
