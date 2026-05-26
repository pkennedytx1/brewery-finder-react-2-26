export default function BreweryCard({ brewery }) {
    const { id, name } = brewery

    return(
        <>
            <h1 key={id}>{name}</h1>
        </>
    )
}