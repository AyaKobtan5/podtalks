import { Link } from "react-router-dom";
import "../styles/home.css";

const Home = () => {
    return (
        <div className="home-container">
        <div className="container mt-4 text-center home-form-background">
          <h1>Welcome to PodTalks</h1>
                <p className="mt-3">Your one-stop platform for discovering and sharing podcasts.</p>
                <p>Explore our collection of podcasts and join the conversation!</p>
                <Link to="/podcasts" className="btn btn-primary mt-3">Explore Podcasts</Link>
            </div>
        </div>
    );
};

export default Home;
