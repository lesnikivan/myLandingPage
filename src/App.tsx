import React from 'react';
import './index.css';

interface FeatureCardProps {
  title: string;
  description: string;
  cardIdentifier: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ title, description, cardIdentifier }) => {
  return (
    <div className={`feature-card ${cardIdentifier}`}>
      <div className="card-background-effect"></div>
      <div className="card-content">
        <div className="icon-placeholder"></div>
        <h3 className="card-title">{title}</h3>
        <p className="card-description">{description}</p>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <div className="app-container">
      <div className="content-wrapper">
        <header className="header">
          <h1>Crafting Digital Solutions with React and Node.js</h1>
          <p className="subtitle">
            Specializing in the development of modern, optimized, and scalable web applications.
            <br />
            Design & Development by: Wiv
          </p>
        </header>

        <main className="features-section">
          <div className="features-grid">
            <FeatureCard
              title="Intuitive Frontend (React)"
              description="I transform complex requirements into a fluid and responsive user experience, focusing on speed and aesthetics."
              cardIdentifier="card-frontend-dev"
            />

            <FeatureCard
              title="Robust Backend (Node.js)"
              description="I build reliable, secure, and scalable APIs and server architectures ready to support millions of users."
              cardIdentifier="card-backend-dev"
            />

            <FeatureCard
              title="End-to-End Digital Solutions"
              description="I offer complete Full-Stack implementation, from concept to production, ensuring optimization at every level."
              cardIdentifier="card-fullstack-solution"
            />
          </div>

          <div className="call-to-action">
              <h2>Got a Challenge? I Have the Solution.</h2>
              <p>Stop wasting time on unfinished solutions. Request a free consultation and transform your digital presence today.</p>
              <button className="cta-button">Start a Project</button>
          </div>
        </main>
      </div>

      <footer className="footer-wave"></footer>
    </div>
  );
};

export default App;