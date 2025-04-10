import ProfileImage from "@assets/Images/ProfileImage.png"; // Correct image import
import { BirthdayIcon, CalenderIcon, EmailIcon, GenderIcon, PhoneIcon } from "@svg";

export const CrisisAlertData = [
  {
    name: "Melody Macy",
    timestamp: "March 7, 2025 - 3:30 AM",
    message: "I want to Die ...",
    profileImage: ProfileImage, 
  },
  {
    name: "Kate Morrison",
    timestamp: "March 7, 2025 - 3:30 AM",
    message: "I want to Die ...",
    profileImage: ProfileImage, 
  },
  {
    name: "Melody Macy",
    timestamp: "March 7, 2025 - 3:30 AM",
    message: "I want to Die ...",
    profileImage: ProfileImage, 
  },
  {
    name: "Kate Morrison",
    timestamp: "March 7, 2025 - 3:30 AM",
    message: "I want to Die ...",
    profileImage: ProfileImage, 
  },
];
export type ClientDataProps = {
 
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    phoneNumber: string;
    dob: string;
    gender: string;
    password: string;
    confirmPassword: string;
    profilePicture: string;
};
// export const clientDummyData: ClientDataProps [] = [
//     {
//         id: "1",
//         name: "John Doe",
//         information: "john.doe@example.com",
//         gender: "Male",
//         age: 28,
//         lastUsage: "2024-03-18",
//         status: "Active",
//         action: "View Details",
//         profilePicture: '',
//     },
//     {
//       id: "2",
//         name: "Jane Smith",
//         information: "jane.smith@example.com",
//         gender: "Female",
//         age: 34,
//         lastUsage: "2024-03-17",
//         status: "Inactive",
//          profilePicture: '',
//         action: "View Details"
//     },
//     {
//       id: "3",
//         name: "Michael Johnson",
//         information: "michael.johnson@example.com",
//         gender: "Male",
//         age: 45,
//         lastUsage: "2024-03-16",
//         status: "Active",
//         action: "View Details",
//          profilePicture: ''
//     },
//     {
//       id: "4",
//         name: "Emily Davis",
//         information: "emily.davis@example.com",
//         gender: "Female",
//         age: 30,
//         lastUsage: "2024-03-15",
//         status: "Inactive",
//         action: "View Details",
//          profilePicture: ''
//     },
//     {
//       id: "5",
//         name: "Robert Wilson",
//         information: "robert.wilson@example.com",
//         gender: "Male",
//         age: 40,
//         lastUsage: "2024-03-14",
//         status: "Active",
//         action: "View Details",
//          profilePicture: ''
//     },
//     {
//       id: "5",
//         name: "Robert Wilson",
//         information: "robert.wilson@example.com",
//         gender: "Male",
//         age: 40,
//         lastUsage: "2024-03-14",
//         status: "Active",
//         action: "View Details",
//          profilePicture: '',
//     },
//     {
//       id: "5",
//         name: "Robert Wilson",
//         information: "robert.wilson@example.com",
//         gender: "Male",
//         age: 40,
//         lastUsage: "2024-03-14",
//         status: "Active",
//         action: "View Details",
//          profilePicture: ''
//     },
//     {
//       id: "5",
//         name: "obert Wilson",
//         information: "robert.wilson@example.com",
//         gender: "Male",
//         age: 40,
//         lastUsage: "2024-03-14",
//         status: "Active",
//         action: "View Details",
//          profilePicture: ''
//     },
//     {
//       id: "5",
//         name: "bert Wilson",
//         information: "robert.wilson@example.com",
//         gender: "Male",
//         age: 40,
//         lastUsage: "2024-03-14",
//         status: "Active",
//         action: "View Details",
//          profilePicture: ''
//     },
//     {
//       id: "5",
//         name: "ob\erlson",
//         information: "robert.wilson@example.com",
//         gender: "Male",
//         age: 40,
//         lastUsage: "2024-03-14",
//         status: "Active",
//         action: "View Details",
//          profilePicture: ''
//     },
//     {
//       id: "5",
//         name: "R Wilson",
//         information: "robert.wilson@example.com",
//         gender: "Male",
//         age: 40,
//         lastUsage: "2024-03-14",
//         status: "Active",
//         action: "View Details",
//          profilePicture: ''
//     }
    
// ];
export const contactDetails = [
  { icon: EmailIcon , label: "Email", value: "james.carter@example.com" },
  { icon: PhoneIcon, label: "Phone Number", value: "(312) 555-7842" },
  { icon: BirthdayIcon, label: "Age", value: "45" },
  { icon: GenderIcon, label: "Gender", value: "Female" },
  { icon: CalenderIcon, label: "Last Usage", value: "March 7, 2025 10:30Am" }
];

export type PractitionerDataProps = {
    id: string;
    name: string;
    contactInformation: string;
    address: string;
    clients: string;
    action: string;
 };
export const PractitionerDummyData: PractitionerDataProps [] = [
    {
        id: "1",
        name: "John Doe",
        contactInformation: "john.doe@example.com",
        address: "Street 5 Block D Newyork, NY, 12345",
        action: "View Details",
        clients: "12/20"

     },
    {
      id: "2",
        name: "Jane Smith",
        contactInformation: "jane.smith@example.com",
         address: "Street 5 Block D Newyork, NY, 12345",
        action: "View Details",
         clients: "12/20"
    },
    {
      id: "3",
        name: "Michael Johnson",
        contactInformation: "michael.johnson@example.com",
         address: "Street 5 Block D Newyork, NY, 12345",
         action: "View Details",
          clients: "12/20"

     },
    {
      id: "4",
        name: "Emily Davis",
        contactInformation: "emily.davis@example.com",
        address: "Street 5 Block D Newyork, NY, 12345",      
         action: "View Details",
          clients: "12/20"

     },
    {
      id: "5",
        name: "Robert Wilson",
        contactInformation: "robert.wilson@example.com",
        address: "Street 5 Block D Newyork, NY, 12345",         
        action: "View Details",
         clients: "12/20"

     },
  ]