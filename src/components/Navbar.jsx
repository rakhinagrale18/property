function Navbar () {
    return (

        <nav className="navbar">
            <h1>Dream Home</h1>
            <div style={{float:'right'}}>
                <a href="#home">Home</a>
                  <a href="#services">Services</a>
                    <a href="#agents">Agents</a>
                      <a href="#listings">Listings</a>
                        <a href="#contact">Contact</a>
            </div>
        </nav>
    )
}

export default Navbar;
