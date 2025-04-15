import ApexCharts from "react-apexcharts";
import { useEffect, useState } from "react";
import { WeeklyCAITAStats } from "@pages/Dashboard/Dashboard";

interface LineChartProps {
  weeklyStats: WeeklyCAITAStats[];
  loading?: boolean;
}

export const LineChart = ({ weeklyStats = [], loading = false }: LineChartProps) => {
  const [chartOptions, setChartOptions] = useState({});
  const [chartSeries, setChartSeries] = useState<
    { name: string; data: number[] }[]
  >([]);

  useEffect(() => {
    if (weeklyStats && weeklyStats.length > 0) {
      const categories = weeklyStats.map((stat) => stat.day);
      const usageData = weeklyStats.map((stat) => stat.usage);

      setChartOptions({
        chart: {
          id: "caita-usage-chart",
          height: 450,
          type: "line",
          zoom: {
            enabled: false,
          },
          toolbar: {
            show: false,
          },
        },
        stroke: {
          curve: "smooth",
          width: 2,
        },
        fill: {
          type: "gradient",
          gradient: {
            type: "linear",
            shadeIntensity: 8,
            gradientToColors: ["#B22222"],
            inverseColors: false,
            opacityFrom: 1,
            opacityTo: 1,
            stops: [0, 100],
          },
        },
        title: {
          text: "CAITA Usage (Last 7 Days)",
          align: "left",
          style: {
            fontSize: "18px",
            fontWeight: "bold",
            color: "#333",
          },
        },
        xaxis: {
          categories: categories,
        },
        yaxis: {
          min: 0,
          max: Math.max(...usageData, 10) * 1.2, // Dynamic max with 20% headroom
          title: {
            text: "Number of Interactions",
          },
        },
        tooltip: {
          shared: true,
          intersect: false,
        },
      });

      setChartSeries([
        {
          name: "CAITA Usage",
          data: usageData,
        },
      ]);
    } else {
      // Fallback to default data if no weeklyStats provided
      const currentDate = new Date();
      const weekDays = [];

      // Generate last 7 days (including today)
      for (let i = 6; i >= 0; i--) {
        const date = new Date();
        date.setDate(currentDate.getDate() - i);
        weekDays.push(
          date.toLocaleDateString("en-US", {
            weekday: "short",
            month: "short",
            day: "numeric",
          })
        );
      }

      setChartOptions({
        chart: {
          id: "caita-usage-chart",
          height: 450,
          type: "line",
          zoom: {
            enabled: false,
          },
          toolbar: {
            show: false,
          },
        },
        stroke: {
          curve: "smooth",
          width: 2,
        },
        fill: {
          type: "gradient",
          gradient: {
            type: "linear",
            shadeIntensity: 8,
            gradientToColors: ["#B22222"],
            inverseColors: false,
            opacityFrom: 1,
            opacityTo: 1,
            stops: [0, 100],
          },
        },
        title: {
          text: "CAITA Usage (Last 7 Days)",
          align: "left",
          style: {
            fontSize: "18px",
            fontWeight: "bold",
            color: "#333",
          },
        },
        xaxis: {
          categories: weekDays,
        },
        yaxis: {
          min: 0,
          max: 12,
          title: {
            text: "Number of Interactions",
          },
        },
        tooltip: {
          shared: true,
          intersect: false,
        },
      });

      setChartSeries([
        {
          name: "CAITA Usage",
          data: [5, 8, 12, 6, 9, 7, 10],
        },
      ]);
    }
  }, [weeklyStats]);

  if (loading) {
    return (
      <div className="bg-white shadow-md p-6 border border-[#E5E5E5] rounded-2xl h-[450px] flex items-center justify-center">
        <div className="animate-pulse text-gray-500">Loading chart data...</div>
      </div>
    );
  }

  return (
    <div className="bg-white shadow-md p-6 border border-[#E5E5E5] rounded-2xl">
      <ApexCharts
        options={chartOptions}
        series={chartSeries}
        type="line"
        height={450}
      />
    </div>
  );
};

export default LineChart;