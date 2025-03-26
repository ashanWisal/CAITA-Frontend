//  import { CrisisAlertCard } from '@components/CrisisAlertCard';
import { DashboardCard } from '@components/DasboardCard';
import { Header } from '@components/Header';
import { LineChart } from '@components/LineChart';
 
 const Dashboard = () => {
  return (
    <>
    <div className='p-2 border-b-[0.5px] border-[#111827]/10 bg-white'>
    <Header title={'Dashboard'} isSearchBar={true} />
    </div>
    <div className="mt-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 p-6">
       <DashboardCard
        label="CAITA Used"
        value={3671}
        percentage={-0.03}
         />
      <DashboardCard
        label="Total Clients"
        value={8000}
        percentage={0.15}
        iconSize={20}
        />
      <DashboardCard
        label="New Clients"
        value={1234}
        percentage={-2.5}
         />
      <DashboardCard
        label="Active Clients"
        value={2000}
        percentage={5}
         />
    </div>

    <div className='flex gap-2 w-full p-6'> 
      <div className='w-full'> 
       <LineChart />
      </div>
      {/* <div className='w-[30%]' >
        <CrisisAlertCard />
      </div> */}
    </div>
    </>
  )
}
export default Dashboard;