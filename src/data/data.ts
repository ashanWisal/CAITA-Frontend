import ProfileImage from "@assets/Images/ProfileImage.png";
import { ClientDataProps } from "@pages/clients/dtos/Client.dto";
import {
  BirthdayIcon,
  CalenderIcon,
  EmailIcon,
  GenderIcon,
  PhoneIcon,
} from "@svg";


export const CrisisAlertData = [
  {
    name: "Melody Macy",
    email: "melody.macy@example.com",
    message: "I want to Die ...",
    profileImage: ProfileImage,
  },
  {
    name: "Kate Morrison",
    email: "melody.macy@example.com",
    message: "I want to Die ...",
    profileImage: ProfileImage,
  },
  {
    name: "Melody Macy",
    email: "melody.macy@example.com",
    message: "I want to Die ...",
    profileImage: ProfileImage,
  },
  {
    name: "Kate Morrison",
    email: "melody.macy@example.com",
    message: "I want to Die ...",
    profileImage: ProfileImage,
  },
  {
    name: "Kate Morrison",
    email: "melody.macy@example.com",
    message: "I want to Die ...",
    profileImage: ProfileImage,
  },
  {
    name: "Melody Macy",
    email: "melody.macy@example.com",
    message: "I want to Die ...",
    profileImage: ProfileImage,
  },
  {
    name: "Melody Macy",
    email: "melody.macy@example.com",
    message: "I want to Die ...",
    profileImage: ProfileImage,
  },
  {
    name: "Kate Morrison",
    email: "melody.macy@example.com",
    message: "I want to Die ...",
    profileImage: ProfileImage,
  },
  {
    name: "Kate Morrison",
    email: "melody.macy@example.com",
    message: "I want to Die ...",
    profileImage: ProfileImage,
  },
  {
    name: "Melody Macy",
    email: "melody.macy@example.com",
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
    profilePicture: "",
  },
];
export const contactDetails = [
  { icon: EmailIcon, label: "Email", value: "james.carter@example.com" },
  { icon: PhoneIcon, label: "Phone Number", value: "(312) 555-7842" },
  { icon: BirthdayIcon, label: "Age", value: "45" },
  { icon: GenderIcon, label: "Gender", value: "Female" },
  { icon: CalenderIcon, label: "Last Usage", value: "March 7, 2025 10:30Am" },
];
export type PractitionerDataProps = {
  id: string;
  name: string;
  lastName?: string;
  contactInformation: string;
  address: string; 
  clients: string; 
  action: string;
  contactNo?: string;
  practiceName: string;
  joinDate: string; 
  requestDate?: string;
  status?: string; 
};
export const PractitionerDummyData: PractitionerDataProps[] = [
  {
    id: "1",
    name: "John ",
    lastName: "Doe",
    contactNo:"(312) 555-7842",
    contactInformation: "john.doe@example.com",
    address: "Street 5 Block D Newyork,NY, 12345",
    practiceName: "ABC Clinic",
    action: "View Details",
    joinDate: "March 7, 2025",
    clients: "3",
  },
  {
    id: "2",
    name: "Jane ",
    lastName: "Smith",
    contactNo:"(312) 555-7842",
    contactInformation: "jane.smith@example.com",
    practiceName: "ABC Clinic",
    address: "Street 5 Block D Newyork,NY, 12345",
    action: "View Details",
    joinDate: "March 7, 2025",
    clients: "2",
  },
  {
    id: "3",
    name: "Jane ",
    lastName: "Smith",
    contactNo:"(312) 555-7842",
    contactInformation: "jane.smith@example.com",
    practiceName: "ABC Clinic",
    address: "Street 5 Block D Newyork,NY, 12345",
    action: "View Details",
    joinDate: "March 7, 2025",
    clients: "5",
  },
  {
    id: "4",
    name: "Jane",
    lastName: "Smith",
    contactNo:"(312) 555-7842",
    contactInformation: "jane.smith@example.com",
    practiceName: "ABC Clinic",
    address: "Street 5 Block D Newyork,NY, 12345",
    action: "View Details",
    joinDate: "March 7, 2025",
    clients: "5",
  },
  {
    id: "5",
    name: "Jane ",
    lastName: "Smith",
    contactNo:"(312) 555-7842",
    contactInformation: "jane.smith@example.com",
    practiceName: "ABC Clinic",
    address: "Street 5 Block D Newyork,NY, 12345",
    action: "View Details",
    joinDate: "March 7, 2025",
    clients: "5",//Ethan Roberts
  },
  
  
];

// US States and Cities data for dropdown selection
export type CityOption = {
  value: string;
  label: string;
};

export type StatesData = {
  [key: string]: CityOption[];
};

export const statesAndCities: StatesData = {
  alabama: [
    { value: "birmingham", label: "Birmingham" },
    { value: "montgomery", label: "Montgomery" },
    { value: "mobile", label: "Mobile" },
    { value: "huntsville", label: "Huntsville" },
    { value: "tuscaloosa", label: "Tuscaloosa" },
  ],
  alaska: [
    { value: "anchorage", label: "Anchorage" },
    { value: "fairbanks", label: "Fairbanks" },
    { value: "juneau", label: "Juneau" },
    { value: "sitka", label: "Sitka" },
    { value: "ketchikan", label: "Ketchikan" },
  ],
  arizona: [
    { value: "phoenix", label: "Phoenix" },
    { value: "tucson", label: "Tucson" },
    { value: "scottsdale", label: "Scottsdale" },
    { value: "mesa", label: "Mesa" },
    { value: "tempe", label: "Tempe" },
  ],
  arkansas: [
    { value: "little-rock", label: "Little Rock" },
    { value: "fayetteville", label: "Fayetteville" },
    { value: "fort-smith", label: "Fort Smith" },
    { value: "springdale", label: "Springdale" },
    { value: "jonesboro", label: "Jonesboro" },
  ],
  california: [
    { value: "los-angeles", label: "Los Angeles" },
    { value: "san-francisco", label: "San Francisco" },
    { value: "san-diego", label: "San Diego" },
    { value: "sacramento", label: "Sacramento" },
    { value: "san-jose", label: "San Jose" },
  ],
  colorado: [
    { value: "denver", label: "Denver" },
    { value: "boulder", label: "Boulder" },
    { value: "colorado-springs", label: "Colorado Springs" },
    { value: "fort-collins", label: "Fort Collins" },
    { value: "aurora", label: "Aurora" },
  ],
  connecticut: [
    { value: "hartford", label: "Hartford" },
    { value: "new-haven", label: "New Haven" },
    { value: "stamford", label: "Stamford" },
    { value: "bridgeport", label: "Bridgeport" },
    { value: "waterbury", label: "Waterbury" },
  ],
  delaware: [
    { value: "wilmington", label: "Wilmington" },
    { value: "dover", label: "Dover" },
    { value: "newark", label: "Newark" },
    { value: "middletown", label: "Middletown" },
    { value: "smyrna", label: "Smyrna" },
  ],
  florida: [
    { value: "miami", label: "Miami" },
    { value: "orlando", label: "Orlando" },
    { value: "tampa", label: "Tampa" },
    { value: "jacksonville", label: "Jacksonville" },
    { value: "tallahassee", label: "Tallahassee" },
  ],
  georgia: [
    { value: "atlanta", label: "Atlanta" },
    { value: "savannah", label: "Savannah" },
    { value: "athens", label: "Athens" },
    { value: "macon", label: "Macon" },
    { value: "augusta", label: "Augusta" },
  ],
  hawaii: [
    { value: "honolulu", label: "Honolulu" },
    { value: "hilo", label: "Hilo" },
    { value: "kailua", label: "Kailua" },
    { value: "kapolei", label: "Kapolei" },
    { value: "kaneohe", label: "Kaneohe" },
  ],
  idaho: [
    { value: "boise", label: "Boise" },
    { value: "nampa", label: "Nampa" },
    { value: "idaho-falls", label: "Idaho Falls" },
    { value: "pocatello", label: "Pocatello" },
    { value: "meridian", label: "Meridian" },
  ],
  illinois: [
    { value: "chicago", label: "Chicago" },
    { value: "springfield", label: "Springfield" },
    { value: "peoria", label: "Peoria" },
    { value: "rockford", label: "Rockford" },
    { value: "champaign", label: "Champaign" },
  ],
  indiana: [
    { value: "indianapolis", label: "Indianapolis" },
    { value: "fort-wayne", label: "Fort Wayne" },
    { value: "bloomington", label: "Bloomington" },
    { value: "evansville", label: "Evansville" },
    { value: "south-bend", label: "South Bend" },
  ],
  iowa: [
    { value: "des-moines", label: "Des Moines" },
    { value: "cedar-rapids", label: "Cedar Rapids" },
    { value: "iowa-city", label: "Iowa City" },
    { value: "davenport", label: "Davenport" },
    { value: "sioux-city", label: "Sioux City" },
  ],
  kansas: [
    { value: "wichita", label: "Wichita" },
    { value: "topeka", label: "Topeka" },
    { value: "kansas-city", label: "Kansas City" },
    { value: "lawrence", label: "Lawrence" },
    { value: "overland-park", label: "Overland Park" },
  ],
  kentucky: [
    { value: "louisville", label: "Louisville" },
    { value: "lexington", label: "Lexington" },
    { value: "bowling-green", label: "Bowling Green" },
    { value: "owensboro", label: "Owensboro" },
    { value: "covington", label: "Covington" },
  ],
  louisiana: [
    { value: "new-orleans", label: "New Orleans" },
    { value: "baton-rouge", label: "Baton Rouge" },
    { value: "shreveport", label: "Shreveport" },
    { value: "lafayette", label: "Lafayette" },
    { value: "lake-charles", label: "Lake Charles" },
  ],
  maine: [
    { value: "portland", label: "Portland" },
    { value: "augusta", label: "Augusta" },
    { value: "bangor", label: "Bangor" },
    { value: "lewiston", label: "Lewiston" },
    { value: "south-portland", label: "South Portland" },
  ],
  maryland: [
    { value: "baltimore", label: "Baltimore" },
    { value: "annapolis", label: "Annapolis" },
    { value: "rockville", label: "Rockville" },
    { value: "frederick", label: "Frederick" },
    { value: "gaithersburg", label: "Gaithersburg" },
  ],
  massachusetts: [
    { value: "boston", label: "Boston" },
    { value: "cambridge", label: "Cambridge" },
    { value: "worcester", label: "Worcester" },
    { value: "springfield", label: "Springfield" },
    { value: "lowell", label: "Lowell" },
  ],
  michigan: [
    { value: "detroit", label: "Detroit" },
    { value: "grand-rapids", label: "Grand Rapids" },
    { value: "ann-arbor", label: "Ann Arbor" },
    { value: "lansing", label: "Lansing" },
    { value: "kalamazoo", label: "Kalamazoo" },
  ],
  minnesota: [
    { value: "minneapolis", label: "Minneapolis" },
    { value: "st-paul", label: "St. Paul" },
    { value: "duluth", label: "Duluth" },
    { value: "rochester", label: "Rochester" },
    { value: "bloomington", label: "Bloomington" },
  ],
  mississippi: [
    { value: "jackson", label: "Jackson" },
    { value: "gulfport", label: "Gulfport" },
    { value: "biloxi", label: "Biloxi" },
    { value: "hattiesburg", label: "Hattiesburg" },
    { value: "meridian", label: "Meridian" },
  ],
  missouri: [
    { value: "st-louis", label: "St. Louis" },
    { value: "kansas-city", label: "Kansas City" },
    { value: "springfield", label: "Springfield" },
    { value: "columbia", label: "Columbia" },
    { value: "jefferson-city", label: "Jefferson City" },
  ],
  montana: [
    { value: "billings", label: "Billings" },
    { value: "missoula", label: "Missoula" },
    { value: "great-falls", label: "Great Falls" },
    { value: "bozeman", label: "Bozeman" },
    { value: "helena", label: "Helena" },
  ],
  nebraska: [
    { value: "omaha", label: "Omaha" },
    { value: "lincoln", label: "Lincoln" },
    { value: "grand-island", label: "Grand Island" },
    { value: "kearney", label: "Kearney" },
    { value: "fremont", label: "Fremont" },
  ],
  nevada: [
    { value: "las-vegas", label: "Las Vegas" },
    { value: "reno", label: "Reno" },
    { value: "henderson", label: "Henderson" },
    { value: "carson-city", label: "Carson City" },
    { value: "north-las-vegas", label: "North Las Vegas" },
  ],
  "new-hampshire": [
    { value: "manchester", label: "Manchester" },
    { value: "nashua", label: "Nashua" },
    { value: "concord", label: "Concord" },
    { value: "derry", label: "Derry" },
    { value: "dover", label: "Dover" },
  ],
  "new-jersey": [
    { value: "newark", label: "Newark" },
    { value: "jersey-city", label: "Jersey City" },
    { value: "trenton", label: "Trenton" },
    { value: "atlantic-city", label: "Atlantic City" },
    { value: "princeton", label: "Princeton" },
  ],
  "new-mexico": [
    { value: "albuquerque", label: "Albuquerque" },
    { value: "santa-fe", label: "Santa Fe" },
    { value: "las-cruces", label: "Las Cruces" },
    { value: "roswell", label: "Roswell" },
    { value: "rio-rancho", label: "Rio Rancho" },
  ],
  "new-york": [
    { value: "new-york-city", label: "New York City" },
    { value: "buffalo", label: "Buffalo" },
    { value: "rochester", label: "Rochester" },
    { value: "syracuse", label: "Syracuse" },
    { value: "albany", label: "Albany" },
  ],
  "north-carolina": [
    { value: "charlotte", label: "Charlotte" },
    { value: "raleigh", label: "Raleigh" },
    { value: "greensboro", label: "Greensboro" },
    { value: "durham", label: "Durham" },
    { value: "winston-salem", label: "Winston-Salem" },
  ],
  "north-dakota": [
    { value: "fargo", label: "Fargo" },
    { value: "bismarck", label: "Bismarck" },
    { value: "grand-forks", label: "Grand Forks" },
    { value: "minot", label: "Minot" },
    { value: "west-fargo", label: "West Fargo" },
  ],
  ohio: [
    { value: "columbus", label: "Columbus" },
    { value: "cleveland", label: "Cleveland" },
    { value: "cincinnati", label: "Cincinnati" },
    { value: "toledo", label: "Toledo" },
    { value: "akron", label: "Akron" },
  ],
  oklahoma: [
    { value: "oklahoma-city", label: "Oklahoma City" },
    { value: "tulsa", label: "Tulsa" },
    { value: "norman", label: "Norman" },
    { value: "lawton", label: "Lawton" },
    { value: "broken-arrow", label: "Broken Arrow" },
  ],
  oregon: [
    { value: "portland", label: "Portland" },
    { value: "salem", label: "Salem" },
    { value: "eugene", label: "Eugene" },
    { value: "gresham", label: "Gresham" },
    { value: "bend", label: "Bend" },
  ],
  pennsylvania: [
    { value: "philadelphia", label: "Philadelphia" },
    { value: "pittsburgh", label: "Pittsburgh" },
    { value: "harrisburg", label: "Harrisburg" },
    { value: "allentown", label: "Allentown" },
    { value: "erie", label: "Erie" },
  ],
  "rhode-island": [
    { value: "providence", label: "Providence" },
    { value: "warwick", label: "Warwick" },
    { value: "cranston", label: "Cranston" },
    { value: "pawtucket", label: "Pawtucket" },
    { value: "newport", label: "Newport" },
  ],
  "south-carolina": [
    { value: "columbia", label: "Columbia" },
    { value: "charleston", label: "Charleston" },
    { value: "greenville", label: "Greenville" },
    { value: "myrtle-beach", label: "Myrtle Beach" },
    { value: "spartanburg", label: "Spartanburg" },
  ],
  "south-dakota": [
    { value: "sioux-falls", label: "Sioux Falls" },
    { value: "rapid-city", label: "Rapid City" },
    { value: "aberdeen", label: "Aberdeen" },
    { value: "brookings", label: "Brookings" },
    { value: "watertown", label: "Watertown" },
  ],
  tennessee: [
    { value: "nashville", label: "Nashville" },
    { value: "memphis", label: "Memphis" },
    { value: "knoxville", label: "Knoxville" },
    { value: "chattanooga", label: "Chattanooga" },
    { value: "clarksville", label: "Clarksville" },
  ],
  texas: [
    { value: "houston", label: "Houston" },
    { value: "dallas", label: "Dallas" },
    { value: "austin", label: "Austin" },
    { value: "san-antonio", label: "San Antonio" },
    { value: "fort-worth", label: "Fort Worth" },
  ],
  utah: [
    { value: "salt-lake-city", label: "Salt Lake City" },
    { value: "provo", label: "Provo" },
    { value: "west-valley-city", label: "West Valley City" },
    { value: "ogden", label: "Ogden" },
    { value: "sandy", label: "Sandy" },
  ],
  vermont: [
    { value: "burlington", label: "Burlington" },
    { value: "montpelier", label: "Montpelier" },
    { value: "rutland", label: "Rutland" },
    { value: "south-burlington", label: "South Burlington" },
    { value: "essex", label: "Essex" },
  ],
  virginia: [
    { value: "richmond", label: "Richmond" },
    { value: "virginia-beach", label: "Virginia Beach" },
    { value: "norfolk", label: "Norfolk" },
    { value: "alexandria", label: "Alexandria" },
    { value: "roanoke", label: "Roanoke" },
  ],
  washington: [
    { value: "seattle", label: "Seattle" },
    { value: "spokane", label: "Spokane" },
    { value: "tacoma", label: "Tacoma" },
    { value: "vancouver", label: "Vancouver" },
    { value: "olympia", label: "Olympia" },
  ],
  "west-virginia": [
    { value: "charleston", label: "Charleston" },
    { value: "huntington", label: "Huntington" },
    { value: "morgantown", label: "Morgantown" },
    { value: "parkersburg", label: "Parkersburg" },
    { value: "wheeling", label: "Wheeling" },
  ],
  wisconsin: [
    { value: "milwaukee", label: "Milwaukee" },
    { value: "madison", label: "Madison" },
    { value: "green-bay", label: "Green Bay" },
    { value: "kenosha", label: "Kenosha" },
    { value: "racine", label: "Racine" },
  ],
  wyoming: [
    { value: "cheyenne", label: "Cheyenne" },
    { value: "casper", label: "Casper" },
    { value: "laramie", label: "Laramie" },
    { value: "gillette", label: "Gillette" },
    { value: "rock-springs", label: "Rock Springs" },
  ],
  "district-of-columbia": [{ value: "washington", label: "Washington" }],
  "puerto-rico": [
    { value: "san-juan", label: "San Juan" },
    { value: "ponce", label: "Ponce" },
    { value: "carolina", label: "Carolina" },
    { value: "bayamon", label: "Bayamón" },
    { value: "caguas", label: "Caguas" },
  ],
};


export const moodData = [
  {
    date: { month: "April", day: "21", year: "2025" },
    hasMood: false,
    moodColor: "#9c4e97",
    message: "No mood recorded for this day",
  },
  {
    date: { month: "April", day: "23", year: "2025" },
    hasMood: true,
    moodColor: "from-orange-300 to-orange-500",
    message: "I did greate Today",
  },
  {
    date: { month: "April", day: "22", year: "2025" },
    hasMood: false,
    moodColor: "#9c4e97",
    message: "No mood recorded for this day",
  },
  {
    date: { month: "April", day: "1", year: "2025" },
    hasMood: true,
    moodColor: "from-orange-300 to-orange-500",
    message: "Testing",
  },
  {
    date: { month: "April", day: "22", year: "2025" },
    hasMood: false,
    moodColor: "#9c4e97",
    message: "i Had a greate Day to day",
  },
];


// data.ts
export type Invoice = {
  id: string;
  plan: string;
  price: string;
  addOns: string;
  addOnsPrice: string;
  addOnsQuantity: string | number;
  total: string;
  billingDate: string;
  status: 'Paid' | 'Pending';
};

export const invoiceData: Invoice[] = [
  {
    id: "#23456",
    plan: "Premier Plan",
    price: "$399.00",
    addOns: "Additional Practitioner Accounts",
    addOnsPrice: "$60.00",
    addOnsQuantity: 2,
    total: "$219.00",
    billingDate: "23 Jan 2023",
    status: "Paid"
  },
  {
    id: "#56489",
    plan: "Premier Plan",
    price: "$399.00",
    addOns: "-",
    addOnsPrice: "-",
    addOnsQuantity: "-",
    total: "$99.00",
    billingDate: "23 Feb 2023",
    status: "Paid"
  },
  {
    id: "#56489",
    plan: "Premier Plan",
    price: "$399.00",
    addOns: "-",
    addOnsPrice: "-",
    addOnsQuantity: "-",
    total: "$99.00",
    billingDate: "23 Mar 2023",
    status: "Paid"
  },
  {
    id: "#98380",
    plan: "Growth Plan",
    price: "$99.00",
    addOns: "Additional Practitioner Accounts",
    addOnsPrice: "$60.00",
    addOnsQuantity: 1,
    total: "$159.00",
    billingDate: "23 Apr 2023",
    status: "Paid"
  },
  {
    id: "#90394",
    plan: "Premier Plan",
    price: "$399.00",
    addOns: "Additional Practitioner Accounts",
    addOnsPrice: "$60.00",
    addOnsQuantity: 2,
    total: "$219.00",
    billingDate: "23 May 2023",
    status: "Paid"
  },
  {
    id: "#929348",
    plan: "Growth Plan",
    price: "$99.00",
    addOns: "Additional Practitioner Accounts",
    addOnsPrice: "$60.00",
    addOnsQuantity: 2,
    total: "$219.00",
    billingDate: "23 Jun 2023",
    status: "Paid"
  },
  {
    id: "#48394",
    plan: "Growth Plan",
    price: "$99.00",
    addOns: "Additional Practitioner Accounts",
    addOnsPrice: "$60.00",
    addOnsQuantity: 2,
    total: "$219.00",
    billingDate: "23 Jul 2023",
    status: "Pending"
  }
];
