function Services() {
    const services= [
        {
        title: "Buy Property",
        desc: "Find your dream home from 1000+ verified listings. Home loans, legal checks, and site visits included."},

        {
        title: "Sell Property",

        desc: "Sell your property with ease. We handle all the paperwork, including title searches and legal checks."},

        {
        title: "Rent Property",
        desc: "Find your dream home from 1000+ verified listings. Home loans, legal checks, and site visits included."},

        {
            title: "Property Valuation",
            desc: "Find your dream home from 1000+ verified listings. Home loans, legal checks, and site visits included."},

            {
               title: "Legal Assistance",
               desc: "complete documentation registry and loan support by our legal team."},

               {
                title: "Home Interiors",
                desc: "Move-in ready homes with modular kitchen furniture and interior design services."
               }
        
    ];

    return (
        <div className="container">
            <section className="services-hero" id="services">
                <h1>Our services</h1>
                <p>Complete real estate solutions for buyers, sellers and renters</p>
            </section>

            <div className="services-grid">
                {services.map((s,i) => (
                    <div className="service-card" key={i}>

                        <div className="service-title">{s.icon}</div>
                            <h3>{s.title}</h3>
                            <p>{s.desc}</p>
                        </div>
                       
                 ))}
            </div>
        </div>
    );
}


export default Services;
