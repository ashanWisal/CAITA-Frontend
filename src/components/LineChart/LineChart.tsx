 import ApexCharts from "react-apexcharts";

const LineChart = () => {
   const options = {
    chart: {
      id: "ciata-usage-chart",
      height: 450,
      type: "line" as const, 
      zoom: {
        enabled: false,
      },
      toolbar: {
        show: false, 
      },
    },
    stroke: {
      curve: "smooth" as const,
      width: 2,
    },
    fill: {
      type: "gradient" as const, 
      gradient: {
         type: "linear" as const,
        shadeIntensity: 8,
        gradientToColors: ["#B22222"],
        inverseColors: false,
        opacityFrom: 1,
        opacityTo: 1,
        stops: [0, 100],
      },
    },
    title: {
      text: "CIATA Usage",
      align: "left" as const,
      style: {
        fontSize: "18px",
        fontWeight: "bold",
        color: "#333",
      },
    },
    xaxis: {
      categories: ["28 Feb", "01 Mar", "02 Mar", "03 Mar", "04 Mar", "05 Mar", "06 Mar"],
      
    },
    yaxis: {
      min: 0,
      max: 12,
    },
    tooltip: {
      shared: true,
      intersect: false,
    },
  };

   const series = [
    {
      name: "CIATA Usage",
      data: [5, 10, 12, 8, 6, 7, 9],
    },
  ];

   return (
    <div className="bg-white shadow-md p-6 border border-[#E5E5E5] rounded-2xl">
      <ApexCharts options={options} series={series} type="line" height={450} />
    </div>
  );
};

export default LineChart;
