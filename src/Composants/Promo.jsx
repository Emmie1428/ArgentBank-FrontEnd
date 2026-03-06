import { PROMOTED_CONTENT } from "../Mocks/HomeMockData"

function Promo () {
    return (
        <div className="hero">
            <section className="hero-content">
                <h2 className="sr-only">Promoted Content</h2>
                {PROMOTED_CONTENT.promo.map((item, index) => (
                    <p key={index} className="subtitle">{item}</p>
                ))}
                <p className="text">{PROMOTED_CONTENT.callToAction}</p>
            </section>
        </div>
    )
}

export default Promo