function Contact () {

    return (

        <section id="contact" className="section3">
            <h2>Contact Us</h2>

        
        <form className="inquiry">
                <input type="text" placeholder="Your Name" /><br/>
                <input type="text" placeholder="Your Email" /><br/>
                <input type="Number" placeholder="Your Phone number" /><br/>
                <textarea placeholder="Message" rows="5"></textarea><br/>

                <button className="btn"> Submit Inquiry</button>
                </form>
          
        </section>
    )
}

export default Contact;