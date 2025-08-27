import React from 'react';
import './ProfileCard.css';

const ProfileCard = ({ name, image, description }) => {
  return (
    <div className="profile-card">
      <img src={image} alt={`${name}'s profile`} />
      <h2>{name}</h2>
      <p>{description}</p>
    </div>
  );
};

export default ProfileCard;
import React from 'react';
import './App.css';
import ProfileCard from './components/ProfileCard';

function App() {
  return (
    <div className="app-container">
      <h1>Meet the Team</h1>
      <div className="card-grid">
        <ProfileCard
          name="Mary Obi"
          image="https://via.placeholder.com/150"
          description="Veterinary Entrepreneur & One Health Advocate"
        />
        <ProfileCard
          name="James Ade"
          image="https://via.placeholder.com/150"
          description="Frontend Developer & UI Designer"
        />
        <ProfileCard
          name="Amina Bello"
          image="https://via.placeholder.com/150"
          description="Data Analyst & Sustainability Enthusiast"
        />
      </div>
    </div>
  );
}

export default App;
.profile-card {
  background-color: #fff;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
  padding: 1rem;
  width: 250px;
  transition: transform 0.3s ease;
}

.profile-card:hover {
  transform: translateY(-5px);
}

.profile-card img {
  width: 100%;
  border-radius: 8px;
}

.profile-card h2 {
  margin: 0.5rem 0;
  font-size: 1.2rem;
}

.profile-card p {
  font-size: 0.95rem;
  color: #555;
}
.app-container {
  text-align: center;
  padding: 2rem;
  font-family: 'Segoe UI', sans-serif;
}

.card-grid {
  display: flex;
  justify-content: center;
  gap: 2rem;
  flex-wrap: wrap;
}