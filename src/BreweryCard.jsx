export default function BreweryCard({ brewery }) {
    const { name, brewery_type, city, state } = brewery

    return (
        <article className="brewery-card">
            <h2>{name}</h2>
            <p>
                {[brewery_type, city, state].filter(Boolean).join(' · ')}
            </p>
        </article>
    )
}