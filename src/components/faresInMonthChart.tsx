import { useEffect, useState } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
  Colors,
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import type { ChartDataset, FaresData, RoutesData } from '../types/types';
import { getFares } from '../services/fares';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler, Colors);

const FaresInMonthChart = () => {
  const [routes, setRoutes] = useState<RoutesData[]>([]);
  const [faresData, setFaresData] = useState<FaresData>();
  const [datasets, setDatasets] = useState<ChartDataset[]>([]);

  const createDatasets = () => {
    if (faresData) {
      const fares = faresData.fares.map((fare: { inserted_at: string; max_fare: number }) => {
        return { x: fare.inserted_at, y: fare.max_fare };
      });
      fares.sort((a: ChartDataset, b: ChartDataset) => {
        const dateA = new Date(a.x).getTime();
        const dateB = new Date(b.x).getTime();
        return dateA - dateB;
      });
      setDatasets(fares);
    }
  };

  useEffect(() => {
    const fetchFares = async () => {
      try {
        const data: unknown = await getFares('DUB', 'RZE', '2026-12-01');
        setFaresData(data as FaresData);
      } catch (error) {
        console.error('Error fetching fares data:', error);
      }
    };

    fetchFares();
  }, []);

  useEffect(() => {
    createDatasets();
  }, [faresData]);

  return (
    <Line
      data={{
        labels: [],
        datasets: [
          // render datasets in map()
          {
            label: 'DUB - LUZ',
            data: datasets,
            fill: true,
            tension: 0.1,
          },
          // {
          //   label: 'Route 2',
          //   data: [11, 16, 13, 14, 11, 16, 11, 19],
          //   fill: true,
          //   tension: 0.1,
          // },
        ],
      }}
      options={{
        responsive: true,
        plugins: {
          legend: { position: 'top' },
          title: { display: true, text: 'Fares In Month' },
        },
      }}
    />
  );
};

export default FaresInMonthChart;
