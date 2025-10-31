import './App.css';
import ProfileCard from './components/ProfileCard';

function App() {
  return (
    <div className="app-container">
      <h1>My Profile Cards</h1>
      <div className="card-list">
        <ProfileCard
          name="Hamza Lawal"
          image="https://via.placeholder.com/150"
          description="A Petroleum Chemistry graduate passionate about Oil and Gas Engineering."
        />
        <ProfileCard
          name="Aisha Musa"
          image="https://via.placeholder.com/150"
          description="A creative web designer with a love for clean, modern UI."
        />
        <ProfileCard
          name="John Doe"
          image="https://via.placeholder.com/150"
          description="A data validator and analyst exploring technology and analytics."
        />
      </div>
    </div>
  );
}

export default App;
