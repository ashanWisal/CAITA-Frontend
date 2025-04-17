const Loader = () => {
    return (
      <div className="flex justify-center items-center h-full w-full z-[800] top-0 fixed inset-0 align-middle backdrop-blur-sm">
        <div className="loader border-8 border-[#e5e7eb] border-l-[#640c0c] w-16 h-16 rounded-full animate-spin"></div>
      </div>
    );
  };
  
  export default Loader;

  // const Loader = () => {
  //   return (
  //     <div className="flex justify-center items-center h-full w-full z-[800] top-0 fixed inset-0 align-middle backdrop-blur-sm">
  //       <div className="relative w-24 h-24 rounded-full" style={{
  //         backgroundImage: 'linear-gradient(#6A0DAD, #ffffff, #B22222)',
  //         animation: 'spinGradient 1.2s linear infinite',
  //         position: 'absolute',
  //         top: '50%',
  //         left: '50%',
  //         transform: 'translate(-50%, -50%)',
  //       }}>
  //         {[5, 10, 25, 50].map((blur, idx) => (
  //           <span
  //             key={idx}
  //             className="absolute w-full h-full rounded-full"
  //             style={{
  //               backgroundImage: 'linear-gradient(#6A0DAD, #ffffff, #B22222)',
  //               filter: `blur(${blur}px)`,
  //             }}
  //           />
  //         ))}
  //         <div
  //           className="absolute rounded-full border-[5px] border-white"
  //           style={{
  //             top: '10px',
  //             left: '10px',
  //             right: '10px',
  //             bottom: '10px',
  //             backgroundColor: '#fff',
  //             opacity: '80%',
  //             content: '""',
  //           }}
  //         ></div>
  //         <style>
  //           {`
  //             @keyframes spinGradient {
  //               0% {
  //                 transform: translate(-50%, -50%) rotate(0deg);
  //               }
  //               100% {
  //                 transform: translate(-50%, -50%) rotate(360deg);
  //               }
  //             }
  //           `}
  //         </style>
  //       </div>
  //     </div>
  //   );
  // };
  
  // export default Loader;
  
