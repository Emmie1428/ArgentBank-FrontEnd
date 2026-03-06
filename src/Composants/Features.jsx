
import { FEATURES } from "../Mocks/HomeMockData"

function Features () {
    return (
        <section className="features">
            <h2 className="sr-only">Features</h2>
            {FEATURES.map((item, index) => (
                <div key={index} className="feature-item">
                    <img src={item.icon} alt={item.alt} className="feature-icon" />
                    <h3 className="feature-item-title">{item.title}</h3>
                    <p>{item.feature}</p>
                </div>
            ))}
      </section>
    )
}

export default Features