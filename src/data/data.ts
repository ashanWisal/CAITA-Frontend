import ProfileImage from "@assets/Images/ProfileImage.png"; // Correct image import
import { ClientDataProps } from "@components/Clients/dtos/Client.dto";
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

export const clientDummyData: ClientDataProps[] = [
    {
        id: "1",
        firstName: "John",
        lastName: "Doe",
        email: "john.doe@example.com",
        gender: "male",
        phoneNumber: "289-555-1234",
        dob: "1990-01-01",
        password: "password123",
        confirmPassword: "password123",
        profilePicture: '',
    },
    
    
];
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