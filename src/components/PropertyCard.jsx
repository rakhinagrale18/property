function PropertyCard({ property}) {
    return(
        <div className="card">
            <img src={property.img} alt={property.title} />

            <div className="card-body">
                <span className="tag">{property.type}</span>
                <h4>{property.title}</h4>
                <p>{property.location}</p>
                <p><strong>{property.price}</strong></p>
                <p>{property.beds} Beds | {property.baths} Baths</p>
        </div>
        </div>

    );
}

export default PropertyCard;