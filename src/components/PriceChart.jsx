import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

// تسجيل مكونات الرسم البياني
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

// دالة لعرض مخطط الأسعار
function PriceChart({ property }) {
  // بيانات وهمية لتطور السعر (يمكن استبدالها ببيانات حقيقية)
  const priceHistory = [
    { month: 'يناير', price: property.price * 0.85 },
    { month: 'فبراير', price: property.price * 0.90 },
    { month: 'مارس', price: property.price * 0.88 },
    { month: 'أبريل', price: property.price * 0.92 },
    { month: 'مايو', price: property.price * 0.95 },
    { month: 'يونيو', price: property.price }
  ];

  // إعدادات الرسم البياني
  const chartData = {
    labels: priceHistory.map(item => item.month),
    datasets: [
      {
        label: 'سعر العقار',
        data: priceHistory.map(item => item.price),
        borderColor: 'rgb(75, 192, 192)',
        backgroundColor: 'rgba(75, 192, 192, 0.2)',
        tension: 0.1
      }
    ]
  };

  // خيارات الرسم البياني
  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: 'تطور سعر العقار خلال الأشهر الماضية'
      }
    },
    scales: {
      y: {
        beginAtZero: false,
        ticks: {
          callback: function(value) {
            return '$' + value.toLocaleString();
          }
        }
      }
    }
  };

  return (
    <div style={{ margin: '20px 0', padding: '20px', border: '1px solid #ddd', borderRadius: '8px' }}>
      <h3>📈 مخطط تطور السعر</h3>
      <div style={{ height: '300px' }}>
        <Line data={chartData} options={chartOptions} />
      </div>
    </div>
  );
}

export default PriceChart;
