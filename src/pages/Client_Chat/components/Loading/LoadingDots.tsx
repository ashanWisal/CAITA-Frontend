const LoadingDots = () => (
    <div className="flex space-x-2 justify-center items-center h-6">
      <div
        className="w-2 h-2 bg-[#3C2998] rounded-full animate-[wave_1s_ease-in-out_infinite]"
        style={{ animationDelay: "0s" }}
      ></div>
      <div
        className="w-2 h-2 bg-[#3C2998] rounded-full animate-[wave_1s_ease-in-out_infinite]"
        style={{ animationDelay: "0.1s" }}
      ></div>
      <div
        className="w-2 h-2 bg-[#3C2998] rounded-full animate-[wave_1s_ease-in-out_infinite]"
        style={{ animationDelay: "0.2s" }}
      ></div>
    </div>
  );
  
  export default LoadingDots;