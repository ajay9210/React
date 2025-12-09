
import { Link } from 'react-router-dom';



function Navbar() {

const token = localStorage.getItem("token");

console.log("Token in Navbar:", token);

const  logout =(e)=>{
    e.preventDefault();
    localStorage.removeItem("token");
    alert("Logged out successfully");
    window.location.href="/signin";
}

    return (
        <nav className="navbar navbar-expand-lg navbar-light bg-light">
            <div className="container-fluid">
                <a className="navbar-brand" href="#">Ecommerce</a>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                    <span className="navbar-toggler-icon"></span>   
                </button>
                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav">
                        <li className="nav-item">
                          <Link to='/'>Home</Link>
                        </li>
                        <li className="nav-item">
                             <Link to='/about'>About</Link>
                        </li>
                        <li className="nav-item">
                             <Link to='/contact'>contact</Link>
                        </li>
                        { !token ? (
                            <>
                        <li className="nav-item">
                             <Link to="/signin">Sign In</Link>
                        </li>
                        <li className="nav-item">
                             <Link to="/signup">Sign Up</Link>
                        </li>
                        </>
                        ) :
                        (
                            <>
                        <li className="nav-item">
                            <Link to="/skills">Skills</Link>
                        </li>
                         <li className="nav-item">
                             <button onClick={logout}>Logout</button>
                        </li>
                          <li className="nav-item">
                            <Link to="/porfile">porfile</Link>
                        </li>
                        </>
                        )
                    }
                    </ul>
                </div>
            </div>
    </nav>
    );
}

export default Navbar;