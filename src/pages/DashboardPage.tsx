import React, { useEffect } from 'react';
import { DashboardLayout } from '../components/dashboard/DashboardLayout';
import { Sidebar } from '../components/dashboard/Sidebar';
import { Header } from '../components/dashboard/Header';
import { DataProfileCards } from '../components/dashboard/DataProfileCards';
import { RecommendationCard } from '../components/dashboard/RecommendationCard';
import { ExplainabilityPanel } from '../components/dashboard/ExplainabilityPanel';
import { VisualizationGrid } from '../components/dashboard/VisualizationGrid';
import { AlternativesList } from '../components/dashboard/AlternativesList';
import { ContextPanel } from '../components/dashboard/ContextPanel';
import { FileUpload } from '../components/dashboard/FileUpload';
import { useDashboard } from '../hooks/useDashboard';
import { useRecommendation } from '../hooks/useRecommendation';

export const DashboardPage: React.FC = () => {
  const dashboard = useDashboard();
  const recommendation = useRecommendation();

  // Sample data for visualization options
  const vizOptions = [
    { id: 'time-series', name: 'Time Series', icon: '📈' },
    { id: 'bar-chart', name: 'Bar Chart', icon: '📊' },
    { id: 'pie-chart', name: 'Pie Chart', icon: '🥧' },
    { id: 'heatmap', name: 'Heatmap', icon: '🔥' },
    { id: 'scatter', name: 'Scatter Plot', icon: '📍' },
    { id: 'histogram', name: 'Histogram', icon: '📉' }
  ];

  // Explanation sections for the explainability panel
  const explanationSections = recommendation.recommendation ? [
    {
      title: 'Technical',
      icon: '⚙️',
      content: recommendation.recommendation.explanation.technical
    },
    {
      title: 'Business',
      icon: '💼',
      content: recommendation.recommendation.explanation.business
    },
    {
      title: 'Governance',
      icon: '📋',
      content: recommendation.recommendation.explanation.governance
    },
    {
      title: 'People',
      icon: '👥',
      content: recommendation.recommendation.explanation.people
    },
    {
      title: 'Tradeoffs',
      icon: '⚖️',
      content: recommendation.recommendation.explanation.tradeoff
    }
  ] : [];

  const handleFileSelect = (file: File, data: unknown) => {
    console.log('File selected:', file.name, data);
  };

  const handleDataParsed = (profile: {
    rows: number;
    columns: number;
    types: number;
    recordsPerSecond: number;
  }) => {
    dashboard.setDataProfile(profile);
    recommendation.generateRecommendation(profile);
  };

  const handleVisualizationSelect = (vizId: string) => {
    dashboard.selectVisualization(vizId);
  };

  const handleAlternativeSelect = (altId: string) => {
    const alt = dashboard.alternatives.find(a => a.id === altId);
    if (alt) {
      dashboard.selectVisualization(altId);
    }
  };

  // Sample data for context panel
  const crownJewels = ['Customer Data', 'Payment System'];
  const complianceFrameworks = ['GDPR', 'SOC 2', 'HIPAA'];

  return (
    <DashboardLayout>
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <main style={{
        display: 'flex',
        flexDirection: 'column',
        overflow: 'auto',
        background: 'var(--color-bg-primary)'
      }}>
        {/* Header */}
        <Header breadcrumb={['Dashboard', 'Data Analysis']} />

        {/* Main Content Area */}
        <div style={{
          flex: 1,
          padding: '32px',
          display: 'flex',
          flexDirection: 'column',
          gap: '32px'
        }}>
          {/* File Upload */}
          <FileUpload
            onFileSelect={handleFileSelect}
            onDataParsed={handleDataParsed}
          />

          {/* Data Profile Cards */}
          {dashboard.dataProfile && (
            <DataProfileCards profile={dashboard.dataProfile} />
          )}

          {/* Recommendation Card */}
          {recommendation.recommendation && (
            <>
              <RecommendationCard
                recommendation={recommendation.recommendation}
              />

              {/* Explanation Panel */}
              <ExplainabilityPanel sections={explanationSections} />

              {/* Visualization Grid */}
              <VisualizationGrid
                visualizations={vizOptions}
                onSelectVisualization={handleVisualizationSelect}
              />

              {/* Alternatives List */}
              <AlternativesList
                alternatives={recommendation.recommendation.alternatives}
                onSelectAlternative={handleAlternativeSelect}
              />
            </>
          )}

          {/* Loading State */}
          {recommendation.loading && (
            <div style={{
              textAlign: 'center',
              padding: '40px',
              color: 'var(--color-text-secondary)'
            }}>
              Generating recommendation...
            </div>
          )}

          {/* Error State */}
          {recommendation.error && (
            <div style={{
              padding: '16px',
              background: 'rgba(239, 68, 68, 0.1)',
              border: '1px solid var(--color-error)',
              borderRadius: '8px',
              color: 'var(--color-error)'
            }}>
              Error: {recommendation.error}
            </div>
          )}
        </div>
      </main>

      {/* Context Panel */}
      <ContextPanel
        recommendationStatus={recommendation.recommendation?.visualization || 'Awaiting data'}
        confidence={recommendation.recommendation?.confidence || 0}
        crownJewels={crownJewels}
        complianceFrameworks={complianceFrameworks}
        riskLevel={recommendation.recommendation?.confidence || 0 > 0.9 ? 'low' : 'medium'}
      />
    </DashboardLayout>
  );
};
