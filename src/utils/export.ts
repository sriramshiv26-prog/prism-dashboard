import { DataProfile } from '../hooks/useDashboard';

export interface ExportOptions {
  includeRecommendation?: boolean;
  includeProfile?: boolean;
  format: 'pdf' | 'csv' | 'json';
}

export const exportData = (
  data: unknown,
  profile: DataProfile | null,
  recommendation: { visualization: string; confidence: number; reasoning: string } | null,
  options: ExportOptions
): Blob | null => {
  try {
    let content = '';

    if (options.format === 'json') {
      const exportObj = {
        timestamp: new Date().toISOString(),
        ...(options.includeProfile && { profile }),
        ...(options.includeRecommendation && { recommendation }),
        data
      };
      content = JSON.stringify(exportObj, null, 2);
      return new Blob([content], { type: 'application/json' });
    }

    if (options.format === 'csv') {
      let csv = 'Data Export Report\n';
      csv += `Export Date: ${new Date().toISOString()}\n\n`;

      if (options.includeProfile && profile) {
        csv += 'Data Profile\n';
        csv += `Rows,Columns,Types,Records Per Second\n`;
        csv += `${profile.rows},${profile.columns},${profile.types},${profile.recordsPerSecond}\n\n`;
      }

      if (options.includeRecommendation && recommendation) {
        csv += 'Recommendation\n';
        csv += `Visualization,Confidence,Reasoning\n`;
        csv += `"${recommendation.visualization}",${recommendation.confidence},"${recommendation.reasoning}"\n`;
      }

      return new Blob([csv], { type: 'text/csv' });
    }

    // PDF simulation (basic text format)
    if (options.format === 'pdf') {
      let pdf = 'PRISM DASHBOARD EXPORT REPORT\n';
      pdf += `Generated: ${new Date().toISOString()}\n`;
      pdf += '='.repeat(50) + '\n\n';

      if (options.includeProfile && profile) {
        pdf += 'DATA PROFILE\n';
        pdf += `  Rows: ${profile.rows.toLocaleString()}\n`;
        pdf += `  Columns: ${profile.columns}\n`;
        pdf += `  Data Types: ${profile.types}\n`;
        pdf += `  Records/Sec: ${profile.recordsPerSecond.toLocaleString()}\n\n`;
      }

      if (options.includeRecommendation && recommendation) {
        pdf += 'RECOMMENDATION\n';
        pdf += `  Visualization: ${recommendation.visualization}\n`;
        pdf += `  Confidence: ${Math.round(recommendation.confidence * 100)}%\n`;
        pdf += `  Reasoning: ${recommendation.reasoning}\n`;
      }

      return new Blob([pdf], { type: 'application/pdf' });
    }

    return null;
  } catch (error) {
    console.error('Export error:', error);
    return null;
  }
};

export const downloadFile = (blob: Blob, filename: string) => {
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  window.URL.revokeObjectURL(url);
  document.body.removeChild(a);
};

export const generateFileName = (format: 'pdf' | 'csv' | 'json'): string => {
  const timestamp = new Date().toISOString().split('T')[0];
  return `prism-dashboard-${timestamp}.${format}`;
};
