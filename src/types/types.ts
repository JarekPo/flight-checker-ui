import type { ChartData, ChartOptions } from 'chart.js/auto';

export type CustomChartProps = {
  data: ChartData<'line'>;
  options?: ChartOptions<'line'>;
};

export type RoutesData = {
  from_airport: string;
  to_airport: string;
  month: string;
};

export type FaresData = {
  origin: string;
  destination: string;
  month: string;
  fares: [
    {
      id: number;
      from_airport: string;
      to_airport: string;
      month: string;
      currency: string;
      min_fare: number;
      max_fare: number;
      avg_fare: number;
      median_fare: number;
      inserted_at: string;
    },
  ];
};

export type ChartDataset = { x: string; y: number };
