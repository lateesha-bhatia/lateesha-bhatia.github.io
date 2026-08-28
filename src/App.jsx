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
            <div>
              <h2>Publications & Core Projects</h2>
              <p>Select another file or build out this markdown renderer.</p>
            </div>
          )}
          {activeFile === 'leetcode_stats.js' && <LeetCodeChart />}
        </div>
      </div>

    </div>
  );
}

export default App;