import { useState } from 'react';
import { FileJson, FileCode, FileText } from 'lucide-react';
import LeetCodeChart from './components/LeetCodeChart';
import experienceData from './data/experience.json'; // Ensure this exists

function App() {
  const [activeFile, setActiveFile] = useState('experience.json');

  const files = [
    { name: 'experience.json', icon: <FileJson size={16} color="#cbcb41" /> },
    { name: 'research.md', icon: <FileText size={16} color="#69b4e7" /> },
    { name: 'leetcode_stats.js', icon: <FileCode size={16} color="#e37933" /> }
  ];

  return (
    <div style={{ display: 'flex', height: '100vh' }}>
      
      {/* Sidebar */}
      <div style={{ width: '250px', backgroundColor: 'var(--vscode-sidebar)', borderRight: '1px solid #333' }}>
        <div style={{ padding: '10px 15px', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '1px' }}>
          Explorer
        </div>
        {files.map(file => (
          <div 
            key={file.name}
            onClick={() => setActiveFile(file.name)}
            style={{ 
              display: 'flex', alignItems: 'center', gap: '8px', padding: '5px 15px', cursor: 'pointer',
              backgroundColor: activeFile === file.name ? 'var(--vscode-active)' : 'transparent'
            }}
          >
            {file.icon} {file.name}
          </div>
        ))}
      </div>

      {/* Editor Main Pane */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        {/* Tabs */}
        <div style={{ display: 'flex', backgroundColor: 'var(--vscode-sidebar)' }}>
          <div style={{ padding: '10px 20px', backgroundColor: 'var(--vscode-bg)', borderTop: '2px solid var(--vscode-blue)' }}>
            {activeFile}
          </div>
        </div>
        
        {/* Content Area */}
        <div style={{ padding: '20px', overflowY: 'auto' }}>
          {activeFile === 'experience.json' && (
            <pre style={{ color: '#ce9178' }}>
              {JSON.stringify(experienceData, null, 2)}
            </pre>
          )}
          {activeFile === 'research.md' && (
            <div style={{ lineHeight: '1.6', color: '#d4d4d4', padding: '10px' }}>
              <h1 style={{ borderBottom: '1px solid #333', paddingBottom: '10px', color: '#569cd6' }}>Publications & Core Projects</h1>

              <h2 style={{ color: '#4ec9b0', marginTop: '25px', fontSize: '1.2em' }}>Bridging Annotation Gaps in Satellite Cloud Detection</h2>
              <p style={{ fontStyle: 'italic', color: '#6a9955', margin: '5px 0' }}>First Author | Under Review, Scientific Reports</p>
              <ul style={{ paddingLeft: '20px', marginBottom: '20px' }}>
                <li>Engineered a physics-based 5-level Attention U-Net for resource-efficient satellite cloud detection, achieving a 0.81 physics-gated Dice Score.[cite: 1]</li>
                <li>Mitigated severe class imbalance on the 38-Cloud Landsat 8 benchmark by developing a custom hybrid BCE and Dice Loss function.[cite: 1]</li>
              </ul>

              <h2 style={{ color: '#4ec9b0', marginTop: '25px', fontSize: '1.2em' }}>Automated Nucleus Segmentation in Histology Images</h2>
              <p style={{ fontStyle: 'italic', color: '#6a9955', margin: '5px 0' }}>Co-Author | Under Review, Digital Health Journal</p>
              <ul style={{ paddingLeft: '20px', marginBottom: '20px' }}>
                <li>Developed and validated model performance for healthcare diagnostics using optimized ML pipelines.[cite: 1]</li>
              </ul>

              <h2 style={{ color: '#4ec9b0', marginTop: '25px', fontSize: '1.2em' }}>Heart Stroke Risk Prediction</h2>
              <p style={{ fontStyle: 'italic', color: '#6a9955', margin: '5px 0' }}>First Author | ICAIIHI 2025</p>
              <ul style={{ paddingLeft: '20px', marginBottom: '20px' }}>
                <li>Implemented an XGBoost framework for 5,110 patient records with a 1:19 class imbalance.[cite: 1]</li>
                <li>Optimized predictive pipelines using SMOTE, achieving 97.90% accuracy and 99.79% AUC.[cite: 1]</li>
              </ul>

              <h2 style={{ color: '#4ec9b0', marginTop: '25px', fontSize: '1.2em' }}>Real-Time Disfluency Correction (NLP)</h2>
              <p style={{ fontStyle: 'italic', color: '#6a9955', margin: '5px 0' }}>Chrome Extension</p>
              <ul style={{ paddingLeft: '20px', marginBottom: '20px' }}>
                <li>Engineered a three-stage pipeline (Whisper ASR + spaCy) to remove stutters and filler words.[cite: 1]</li>
                <li>Achieved a 10% improvement in BLEU/ROUGE scores for downstream summarization models.[cite: 1]</li>
              </ul>
            </div>
          )}
          {activeFile === 'leetcode_stats.js' && <LeetCodeChart />}
        </div>
      </div>

    </div>
  );
}

export default App;