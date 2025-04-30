// import ApexCharts from "react-apexcharts";
// import { useEffect, useState } from "react";
// import { WeeklyCAITAStats } from "@pages/Dashboard/Dashboard";

// interface LineChartProps {
//   weeklyStats: WeeklyCAITAStats[];
//   loading?: boolean;
// }

// export const LineChart = ({
//   weeklyStats = [],
//   loading = false,
// }: LineChartProps) => {
//   const [chartOptions, setChartOptions] = useState({});
//   const [chartSeries, setChartSeries] = useState<
//     { name: string; data: number[] }[]
//   >([]);

//   useEffect(() => {
//     if (weeklyStats && weeklyStats.length > 0) {
//       const categories = weeklyStats.map((stat) => stat.day);
//       const usageData = weeklyStats.map((stat) => stat.usage);

//       setChartOptions({
//         chart: {
//           id: "caita-usage-chart",
//           height: 450,
//           type: "line",
//           zoom: {
//             enabled: false,
//           },
//           toolbar: {
//             show: false,
//           },
//         },
//         stroke: {
//           curve: "smooth",
//           width: 2,
//         },
//         fill: {
//           type: "gradient",
//           gradient: {
//             type: "linear",
//             shadeIntensity: 8,
//             gradientToColors: ["#B22222"],
//             inverseColors: false,
//             opacityFrom: 1,
//             opacityTo: 1,
//             stops: [0, 100],
//           },
//         },
//         title: {
//           text: "CAITA Usage (Last 7 Days)",
//           align: "left",
//           style: {
//             fontSize: "18px",
//             fontWeight: "bold",
//             color: "#333",
//           },
//         },
//         xaxis: {
//           categories: categories,
//         },
//         yaxis: {
//           min: 0,
//           max: Math.max(...usageData, 10) * 1.2,
//           title: {
//             text: "Number of Interactions",
//           },
//         },
//         tooltip: {
//           shared: true,
//           intersect: false,
//         },
//       });

//       setChartSeries([
//         {
//           name: "CAITA Usage",
//           data: usageData,
//         },
//       ]);
//     } else {
//       const currentDate = new Date();
//       const weekDays = [];

//       for (let i = 6; i >= 0; i--) {
//         const date = new Date();
//         date.setDate(currentDate.getDate() - i);
//         weekDays.push(
//           date.toLocaleDateString("en-US", {
//             weekday: "short",
//             month: "short",
//             day: "numeric",
//           })
//         );
//       }

//       setChartOptions({
//         chart: {
//           id: "caita-usage-chart",
//           height: 450,
//           type: "line",
//           zoom: {
//             enabled: false,
//           },
//           toolbar: {
//             show: false,
//           },
//         },
//         stroke: {
//           curve: "smooth",
//           width: 2,
//         },
//         fill: {
//           type: "gradient",
//           gradient: {
//             type: "linear",
//             shadeIntensity: 8,
//             gradientToColors: ["#B22222"],
//             inverseColors: false,
//             opacityFrom: 1,
//             opacityTo: 1,
//             stops: [0, 100],
//           },
//         },
//         title: {
//           text: "CAITA Usage (Last 7 Days)",
//           align: "left",
//           style: {
//             fontSize: "18px",
//             fontWeight: "bold",
//             color: "#333",
//           },
//         },
//         xaxis: {
//           categories: weekDays,
//         },
//         yaxis: {
//           min: 0,
//           max: 12,
//           title: {
//             text: "Number of Interactions",
//           },
//         },
//         tooltip: {
//           shared: true,
//           intersect: false,
//         },
//       });

//       setChartSeries([
//         {
//           name: "CAITA Usage",
//           data: [5, 8, 12, 6, 9, 7, 10],
//         },
//       ]);
//     }
//   }, [weeklyStats]);

//   if (loading) {
//     return (
//       <div className="bg-white shadow-md p-6 border border-[#E5E5E5] rounded-2xl h-[450px] flex items-center justify-center">
//         <div className="animate-pulse text-gray-500">Loading chart data...</div>
//       </div>
//     );
//   }

//   return (
//     <div className="bg-white shadow-md p-6 border border-[#E5E5E5] rounded-2xl">
//       <ApexCharts
//         options={chartOptions}
//         series={chartSeries}
//         type="line"
//         height={450}
//       />
//     </div>
//   );
// };

// export default LineChart;
import ApexCharts from "react-apexcharts";
import { useEffect, useState } from "react";
import { WeeklyCAITAStats } from "@pages/Dashboard/Dashboard";

interface LineChartProps {
  weeklyStats: WeeklyCAITAStats[];
  loading?: boolean;
  customYAxisLabels?: string[]; 
  chartType?: "caita" | "mood"; 
}

export const LineChart = ({
  weeklyStats = [],
  loading = false,
  customYAxisLabels,
  chartType = "caita", 
}: LineChartProps) => {
  const [chartOptions, setChartOptions] = useState({});
  const [chartSeries, setChartSeries] = useState<
    { name: string; data: number[] }[]
  >([]);

  useEffect(() => {
    const categories = weeklyStats.map((stat) => stat.day);
    const usageData = weeklyStats.map((stat) => stat.usage);

    const fallbackData = [0, 1, 2, 3, 4, 3, 2]; 

    const titleText = chartType === "mood" ? "Mood History" : "CAITA Usage (Last 7 Days)";
    const subtitleText = chartType === "mood" ? "Week of April 21 - April 27" : "";

    const annotations = chartType === "mood"
      ? [
          {
            x: categories.length - 1, 
            y: Math.max(...usageData), 
            label: {
              text: "🔥 1 Day Streak",
              style: {
                background: "#000",
                color: "#fff",
                fontSize: "14px",
                padding: {
                  left: 8,
                  right: 8,
                  top: 1,
                  bottom: 4,
                },
                borderRadius: "50",
                margin: {
                  bottom: "16px",
                }
              },
            },
          },
        ]
      : [];

    
    setChartOptions({
      chart: {
        id: "caita-usage-chart",
        height: 450,
        type: "line",
        zoom: { enabled: false },
        toolbar: { show: false },
      },
      annotations: {
        position: "front",
        yaxis: annotations,
      },
      stroke: { curve: "smooth", width: 2 },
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
        text: titleText,
        align: "left",
        style: {
          fontSize: "18px",
          fontWeight: "bold",
          color: "#333",
        },
      },
      subtitle: {
        text: subtitleText,
        align: "left",
        style: {
          fontSize: "14px",
          fontWeight: "normal",
          color: "#666",
        },
      },
      xaxis: {
        categories:
          categories.length > 0
            ? categories
            : Array.from({ length: 7 }, (_, i) => `Day ${i + 1}`),
      },
      yaxis: customYAxisLabels
        ? {
            min: 0,
            max: customYAxisLabels.length - 1,
            labels: {
              formatter: (val: number) =>
                customYAxisLabels[Math.round(val)] || "",
              style: {
                fontSize: "24px",
              },
            },
            title: {
              text: "Emotions",
            },
          }
        : {
            min: 0,
            max: Math.max(...usageData, 10) * 1.2,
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
        name: chartType === "mood" ? "Emotion" : "CAITA Usage",
        data:
          weeklyStats.length > 0
            ? usageData
            : customYAxisLabels
            ? fallbackData
            : [5, 8, 12, 6, 9, 7, 10],
      },
    ]);
  }, [weeklyStats, customYAxisLabels, chartType]);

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

    {/* {chartType === "mood" && (
      <div className="mt-4 text-center text-[#B22222] text-sm font-medium">
        Your mood has been lower recently <br />
        Base on your last 7 days check-Inn
      </div>
    )} */}
  </div>
  )
};

export default LineChart;
