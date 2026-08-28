import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { leetcodeCategoryData } from '../data/leetcode_stats'; // Ensure this data file exists!

export default function LeetCodeChart() {
  return (
    <div style={{ height: '400px', width: '100%', padding: '20px' }}>
      <h3>LeetCode Problems Solved</h3>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={leetcodeCategoryData}
            cx="50%"
            cy="50%"
            innerRadius={80}
            outerRadius={120}
            paddingAngle={5}
            dataKey="value"
          >
            {leetcodeCategoryData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.fill} />
            ))}
          </Pie>
          <Tooltip backgroundColor="#252526" />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}