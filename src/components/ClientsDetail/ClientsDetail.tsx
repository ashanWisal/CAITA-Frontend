import { Header } from "@components/Header";
 import detailImage from "@assets/Images/clientdetail-img.svg"
import { contactDetails } from "@data/data";
 
const ClientsDetail = () => {
  return (
    <div>
      <div className="p-2 border-b-[0.5px] border-[#111827]/10 bg-white">
        <Header isSearchBar={false} title={"Clients"} />
      </div>
<div className="bg-white shadow-md p-6 border border-[#E5E5E5] rounded-[12px] flex flex-col m-6">
    <div>
     <img src={detailImage} alt="detailImage" />
     <p>James Carter</p>
     </div>
     <div>
  {contactDetails?.map((detail, index) => (
    <div key={index} className="flex items-center gap-2">
      {detail?.icon ()}
      <div>
        <p>{detail?.label}</p>
        <p>{detail?.value}</p>
      </div>
    </div>
  ))}
</div>

</div>

    </div>
  );
};
export default ClientsDetail;
