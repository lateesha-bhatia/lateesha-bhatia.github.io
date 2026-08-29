import { useEffect, useState } from 'react';

export default function LeetCodeTab() {
  const USERNAME = 'Lateesha'; // <-- Put your exact LeetCode username here
  
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`https://leetcode-stats-api.herokuapp.com/${USERNAME}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.status === 'success') {
          setStats(data);
        }
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [USERNAME]);

  const topicData = {
    Advanced: [
      { name: 'Dynamic Programming', count: 32 },
      { name: 'Divide and Conquer', count: 10 },
      { name: 'Backtracking', count: 9 },
      { name: 'Trie', count: 6 },
      { name: 'Union-Find', count: 5 },
    ],
    Intermediate: [
      { name: 'Hash Table', count: 35 },
      { name: 'Depth-First Search', count: 30 },
      { name: 'Tree / Binary Tree', count: 28 },
      { name: 'Breadth-First Search', count: 27 },
      { name: 'Binary Search', count: 15 },
    ],
    Fundamental: [
      { name: 'Array', count: 95 },
      { name: 'String', count: 45 },
      { name: 'Two Pointers', count: 30 },
      { name: 'Sorting', count: 18 },
      { name: 'Linked List / Matrix', count: 17 },
    ],
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      {/* Live Submission Heatmap */}
      <div>
        <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>Submission Activity</h2>
        <div style={{ overflowX: 'auto', background: '#ffffff', padding: '1rem', border: '1px solid var(--border)', borderRadius: '8px' }}>
          <img 
            src={`https://leetcard.jacoblin.cool/${USERNAME}?ext=heatmap`} 
            alt="Live LeetCode Heatmap"
            style={{ width: '100%', minWidth: '600px' }}
          />
        </div>
      </div>
      
      {/* Live Contribution & Activity Badge */}
      <div>
        <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>Contribution Summary</h2>
        <div style={{ display: 'flex', justifyContent: 'center', background: '#f1f5f9', padding: '1rem', borderRadius: '8px' }}>
          <img 
            src={`https://leetcard.jacoblin.cool/${USERNAME}?theme=light&font=source_code_pro&ext=activity`} 
            alt="LeetCode Stats Card"
            style={{ maxWidth: '100%', height: 'auto' }}
            onError={(e) => { e.currentTarget.style.display = 'none'; }}
          />
        </div>
      </div>
      
      {/* Categorized Skills Breakdown */}
      <div>
        <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>Mastered Topic Breakdown</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem' }}>
          
          {Object.entries(topicData).map(([level, topics]) => (
            <div key={level} style={{ border: '1px solid var(--border)', borderRadius: '8px', padding: '1rem' }}>
              <h3 style={{ fontSize: '1rem', margin: '0 0 0.75rem 0', color: getLevelColor(level) }}>
                {level}
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {topics.map((t) => (
                  <div key={t.name} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                    <span style={{ color: 'var(--text-secondary)' }}>{t.name}</span>
                    <span style={{ fontWeight: 600 }}>x{t.count}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}

        </div>
      </div>

    </div>
  );
}

const cardStyle = {
  background: '#ffffff',
  border: '1px solid var(--border)',
  borderRadius: '8px',
  padding: '1rem',
  display: 'flex',
  flexDirection: 'column',
  gap: '0.25rem',
};

const labelStyle = {
  fontSize: '0.8rem',
  color: 'var(--text-secondary)',
  textTransform: 'uppercase',
  letterSpacing: '0.5px',
};

function getLevelColor(level) {
  switch (level) {
    case 'Advanced': return '#ef4444';
    case 'Intermediate': return '#eab308';
    case 'Fundamental': return '#22c55e';
    default: return 'inherit';
  }
}