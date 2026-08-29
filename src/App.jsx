import { useState } from 'react';
import LeetCodeChart from './components/LeetCodeChart';
import experienceData from './data/experience.json';
import './index.css';

function App() {
  const [activeTab, setActiveTab] = useState('Experience');
  const tabs = ['Experience', 'Research', 'LeetCode'];

  return (
    <div className="portfolio-container">
      
      {/* Header Area */}
      <header className="header">
        <h1 className="name">Lateesha Bhatia</h1> {/*[cite: 1]*/}
        <a 
          href="https://github.com/lateesha-bhatia" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="github-link"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.2c3-.3 6-1.5 6-6.5a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 5 3 6.2 6 6.5a4.8 4.8 0 0 0-1 3.2v4"></path>
          </svg>
        </a>
      </header>
      {/* Navigation Tabs */}
      <nav className="tabs">
        {tabs.map(tab => (
          <button
            key={tab}
            className={`tab-button ${activeTab === tab ? 'active' : ''}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </nav>

      {/* Main Content Area */}
      <main className="content">
        
        {activeTab === 'Experience' && (
          <div className="experience-section">
            {experienceData.map((job, idx) => (
              <div key={idx} className="job-card">
                <h2 className="job-role">{job.role} @ {job.company}</h2>
                <div className="job-duration">{job.duration}</div>
                <ul>
                  {job.highlights.map((highlight, i) => (
                    <li key={i}>{highlight}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'Research' && (
          <div className="research-section">
            <h2>Publications & Core Projects</h2>
            
            <h3 className="research-title">Bridging Annotation Gaps in Satellite Cloud Detection</h3>
            <div className="research-meta">First Author | Under Review, Scientific Reports[cite: 1]</div>
            <ul>
              <li>Engineered a physics-based 5-level Attention U-Net for resource-efficient satellite cloud detection.[cite: 1]</li>
              <li>Mitigated severe class imbalance on the 38-Cloud Landsat 8 benchmark by developing a custom hybrid BCE and Dice Loss function.[cite: 1]</li>
            </ul>

            <h3 className="research-title">Automated Nucleus Segmentation in Histology Images</h3>
            <div className="research-meta">Co-Author | Under Review, Digital Health Journal[cite: 1]</div>
            <ul>
              <li>Developed and validated model performance for healthcare diagnostics using optimized ML pipelines.[cite: 1]</li>
            </ul>

            <h3 className="research-title">Heart Stroke Risk Prediction</h3>
            <div className="research-meta">First Author | ICAIIHI 2025[cite: 1]</div>
            <ul>
              <li>Implemented an XGBoost framework for 5,110 patient records with a 1:19 class imbalance.[cite: 1]</li>
              <li>Optimized predictive pipelines using SMOTE, achieving 97.90% accuracy and 99.79% AUC.[cite: 1]</li>
            </ul>

            <h3 className="research-title">Real-Time Disfluency Correction (NLP)</h3>
            <div className="research-meta">Chrome Extension[cite: 1]</div>
            <ul>
              <li>Engineered a three-stage pipeline (Whisper ASR + spaCy) to remove stutters and filler words.[cite: 1]</li>
              <li>Achieved a 10% improvement in BLEU/ROUGE scores for downstream summarization models.[cite: 1]</li>
            </ul>
          </div>
        )}

        {activeTab === 'LeetCode' && (
          <div className="leetcode-section">
            <LeetCodeChart />
          </div>
        )}

      </main>
    </div>
  );
}

export default App;