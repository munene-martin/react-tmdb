import React from 'react'
import "./navbar.css"
import Fire from "../../assets/Fire.png"
import Party from "../../assets/Party.png"
import Star from "../../assets/Star.png"

const Navbar = () => {
  return (
    <nav className="navbar">
        <h1>Dj Afro AKA Kimoda</h1>
        <div className="navbar_links">
            <a href="">Popular<img src={Fire} alt="fire_emoji" className="navbar_emoji"/></a>
            <a href="">Top Rated<img src={Star} alt="star_emoji" className="navbar_emoji"/></a>
            <a href="">Upcoming<img src={Party} alt="party_emoji" className="navbar_emoji"/></a>
        </div>
    </nav>
  )
}

export default Navbar;