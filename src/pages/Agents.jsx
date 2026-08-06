function Agents () {
 const agentsData = [
   
 
    {id: 1, name: "Rahul Sharma", role: "Senior Property Agent", phone:"+91 9876543210", img:"https://st2.depositphotos.com/2931363/6569/i/450/depositphotos_65699901-stock-photo-black-man-keeping-arms-crossed.jpg" },

    {id: 2, name:"Priya Verma", role: "Property Agent", phone:"+91 9876543210", img:"https://img.magnific.com/free-photo/lifestyle-beauty-fashion-people-emotions-concept-cheerful-cute-shy-asian-girl-cross-arms-chest-modest-pose-looking-away-as-laughing-smiling-silly-stand-white-background_1258-59330.jpg?semt=ais_test_b&w=740&q=80"},

    {id: 3, name:"Aman Kapoor", role: "Property Agent", phone:"+91 123456789", img:"https://plus.unsplash.com/premium_photo-1682089787056-9ac0c78a2ac2?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW5kaWFuJTIwcGVvcGxlfGVufDB8fDB8fHww"}
 ];

 return (


  <section className="section" id="agents">

    <h2>Our Property Agents</h2>
      <div className="grid">
        {agentsData.map((agent => (
           <div key={agent.id} className="card">
                <img src={agent.img} alt={agent.name} />
                <h3>{agent.name}</h3>
                <p>{agent.role}</p>
                <p>{agent.phone}</p>

           </div>
        )))}
    </div>
  </section>
 )
}

export default Agents;


