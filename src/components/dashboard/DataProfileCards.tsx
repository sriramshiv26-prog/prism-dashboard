import React from 'react';
import './DataProfileCards.css';

interface DataProfile {
  rows: number;
  columns: number;
  types: number;
  recordsPerSecond: number;
}

interface DataProfileCardsProps {
  profile: DataProfile;
}

export const DataProfileCards: React.FC<DataProfileCardsProps> = ({ profile }) => {
  const cards = [
    { label: 'Rows', value: profile.rows, unit: 'records' },
    { label: 'Columns', value: profile.columns, unit: 'fields' },
    { label: 'Data Types', value: profile.types, unit: 'types' },
    { label: 'Records/Sec', value: profile.recordsPerSecond, unit: 'throughput' }
  ];

  return (
    <div className="profile-grid">
      {cards.map((card, idx) => (
        <div key={idx} className="profile-card" data-testid={`profile-card-${idx}`}>
          <span className="profile-label">{card.label.toUpperCase()}</span>
          <span className="profile-value">{card.value.toLocaleString()}</span>
          <span className="profile-unit">{card.unit}</span>
        </div>
      ))}
    </div>
  );
};
