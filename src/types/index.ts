// Component Props Types
export interface KPICardProps {
  label: string;
  value: number | string;
  unit?: string;
  severity?: 'critical' | 'high' | 'medium' | 'low';
  trend?: {
    direction: 'up' | 'down' | 'neutral';
    percentage: number;
    period: string;
  };
  size?: 'small' | 'medium' | 'large';
  onClick?: () => void;
}

export interface TimeSeriesChartProps {
  title: string;
  data: Array<Record<string, any>>;
  series: Array<{
    key: string;
    label: string;
    color: string;
    yAxis?: 'left' | 'right';
  }>;
  period?: '30' | '60' | '90';
  showForecast?: boolean;
  interactive?: boolean;
}

export interface HeatmapProps {
  title: string;
  data: Array<{
    x: string;
    y: string;
    value: number;
  }>;
  xLabel?: string;
  yLabel?: string;
  colorScheme?: 'default' | 'severity' | 'traffic-light';
  interactive?: boolean;
  legend?: boolean;
}

export interface DataTableProps {
  title: string;
  columns: Array<{
    key: string;
    label: string;
    type: 'text' | 'number' | 'date' | 'badge' | 'action';
    sortable?: boolean;
    filterable?: boolean;
    width?: string;
  }>;
  data: Array<Record<string, any>>;
  rowsPerPage?: number;
  enablePivot?: boolean;
  pivotColumns?: string[];
  onRowClick?: (row: any) => void;
  exportFormat?: 'csv' | 'json' | 'both';
}

export interface GeoMapProps {
  title: string;
  data: Array<{
    lat: number;
    lng: number;
    label: string;
    value: number;
    category?: string;
  }>;
  mapType?: 'openstreetmap' | 'satellite' | 'terrain';
  zoom?: number;
  center?: [number, number];
  heatmap?: boolean;
  clustering?: boolean;
  interactive?: boolean;
}

export interface BarChartProps {
  title: string;
  type: 'bar' | 'pie' | 'donut';
  data: Array<{
    label: string;
    value: number;
    color?: string;
  }>;
  orientation?: 'vertical' | 'horizontal';
  stacked?: boolean;
  showValues?: boolean;
  showLegend?: boolean;
  interactive?: boolean;
  onSliceClick?: (label: string) => void;
}

// Dashboard Config Types
export interface GridItem {
  id: string;
  component: string;
  props: Record<string, any>;
  position: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
}

export interface DashboardPage {
  id: string;
  name: string;
  displayName: string;
  type: 'overview' | 'detail' | 'table';
  layout: GridItem[];
  filters?: Filter[];
}

export interface Filter {
  key: string;
  label: string;
  type: 'select' | 'multiselect' | 'text' | 'date' | 'daterange';
  values?: Array<{ label: string; value: any }>;
}

export interface DataSource {
  type: 'api' | 'json' | 'csv' | 'database';
  url?: string;
  data?: any;
  connection?: string;
  query?: string;
  transformers?: Array<{
    type: 'filter' | 'map' | 'aggregate';
    config: any;
  }>;
  cacheDuration?: number;
  refreshInterval?: number;
}

export interface DashboardConfig {
  title: string;
  pages: DashboardPage[];
  dataSources?: Record<string, DataSource>;
  theme?: 'light' | 'dark';
}
