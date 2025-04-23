// import { Toggle } from "@components/toggle";
// import { PractitionerDataProps } from "@data/data";
// import { ActionDeleteIcon, ActionEditIcon, ThreeDotIcon } from "@svg";

// interface ClientTableProps {
//    navigate: (path: string) => void;
// }

// export const DataListing = ({ }: ClientTableProps) => {
//   return [
//     {
//       name: "Client Name",
//       selector: (row: PractitionerDataProps) => (
//         <div className="flex gap-2 items-center">
//           <span>{row?.name}</span>
//         </div>
//       ),
//       sortable: true,
//     },
//     {
//       name: "Contact Information",
//       minWidth: "300px",
//       grow: 0,
//       selector: (row: PractitionerDataProps) => row.contactInformation,
//       sortable: true,
//     },
//     {
//       name: "Practice Name",
//       selector: (row: PractitionerDataProps) => row.address,
//       sortable: true,
//     },
//     {
//       name: "Address",
//       selector: (row: PractitionerDataProps) => row.clients,
//       sortable: true,
//     },
//     {
//         name: "Plan",
//         selector: (row: PractitionerDataProps) => row.clients,
//         sortable: true,
//       },
//       {
//         name: "Client",
//         selector: (row: PractitionerDataProps) => row.clients,
//         sortable: true,
//       },
//       {
//         name: "Join Date",
//         selector: (row: PractitionerDataProps) => row.clients,
//         sortable: true,
//       },
//       {
//         name: "Active/ In-active",
//         selector: (row: PractitionerDataProps) => (row.clients,
//             <Toggle />
//         ),
//         sortable: true,
//       },
//       {
//         name: "Details",
//         selector: (row: PractitionerDataProps) => row.clients,
//         sortable: true,
//       },

//     {
//       name: "Action",
//       selector: (_row: PractitionerDataProps) => (
//         <span className="flex gap-2">
//           <div className="flex gap-2 cursor-pointer">
//             <span>
//               <ThreeDotIcon />
//             </span>

//            </div>
//         </span>
//       ),
//       sortable: false,
//     },
//   ];
// };
