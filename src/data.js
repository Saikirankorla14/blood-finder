export const BLOOD_TYPES = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

export const COMPATIBILITY = {
  'O-':  { canDonateTo: ['A+','A-','B+','B-','AB+','AB-','O+','O-'], canReceiveFrom: ['O-'] },
  'O+':  { canDonateTo: ['A+','B+','AB+','O+'],                       canReceiveFrom: ['O+','O-'] },
  'A-':  { canDonateTo: ['A+','A-','AB+','AB-'],                      canReceiveFrom: ['A-','O-'] },
  'A+':  { canDonateTo: ['A+','AB+'],                                  canReceiveFrom: ['A+','A-','O+','O-'] },
  'B-':  { canDonateTo: ['B+','B-','AB+','AB-'],                      canReceiveFrom: ['B-','O-'] },
  'B+':  { canDonateTo: ['B+','AB+'],                                  canReceiveFrom: ['B+','B-','O+','O-'] },
  'AB-': { canDonateTo: ['AB+','AB-'],                                 canReceiveFrom: ['A-','B-','AB-','O-'] },
  'AB+': { canDonateTo: ['AB+'],                                       canReceiveFrom: ['A+','A-','B+','B-','AB+','AB-','O+','O-'] },
};

export const HOSPITALS = [
  {
    id: 1, name: 'Miami Valley Hospital', address: '1 Wyoming St, Dayton, OH 45409',
    phone: '(937) 208-8000', hours: 'Open 24/7', rating: 4.5, beds: 840,
    lat: 39.7589, lng: -84.1955, verified: true,
    stock: { 'A+': 'available', 'A-': 'low', 'B+': 'available', 'B-': 'unavailable', 'AB+': 'low', 'AB-': 'unavailable', 'O+': 'available', 'O-': 'low' },
    lastUpdated: '10 mins ago',
  },
  {
    id: 2, name: 'Kettering Health Main Campus', address: '3535 Southern Blvd, Dayton, OH 45429',
    phone: '(937) 298-4331', hours: 'Open 24/7', rating: 4.3, beds: 386,
    lat: 39.6884, lng: -84.1688, verified: true,
    stock: { 'A+': 'available', 'A-': 'available', 'B+': 'low', 'B-': 'low', 'AB+': 'unavailable', 'AB-': 'unavailable', 'O+': 'available', 'O-': 'available' },
    lastUpdated: '25 mins ago',
  },
  {
    id: 3, name: "Dayton Children's Hospital", address: '1 Children\'s Plaza, Dayton, OH 45404',
    phone: '(937) 641-3000', hours: 'Open 24/7', rating: 4.7, beds: 155,
    lat: 39.7712, lng: -84.1778, verified: true,
    stock: { 'A+': 'low', 'A-': 'unavailable', 'B+': 'available', 'B-': 'unavailable', 'AB+': 'available', 'AB-': 'low', 'O+': 'low', 'O-': 'unavailable' },
    lastUpdated: '5 mins ago',
  },
  {
    id: 4, name: 'Soin Medical Center', address: '3535 Pentagon Blvd, Beavercreek, OH 45431',
    phone: '(937) 702-4000', hours: 'Open 24/7', rating: 4.2, beds: 256,
    lat: 39.7242, lng: -84.0631, verified: true,
    stock: { 'A+': 'available', 'A-': 'low', 'B+': 'unavailable', 'B-': 'unavailable', 'AB+': 'low', 'AB-': 'unavailable', 'O+': 'available', 'O-': 'low' },
    lastUpdated: '40 mins ago',
  },
  {
    id: 5, name: 'Upper Valley Medical Center', address: '3130 N County Rd 25A, Troy, OH 45373',
    phone: '(937) 440-4000', hours: 'Open 24/7', rating: 4.1, beds: 168,
    lat: 40.0395, lng: -84.1977, verified: false,
    stock: { 'A+': 'unavailable', 'A-': 'unavailable', 'B+': 'available', 'B-': 'available', 'AB+': 'unavailable', 'AB-': 'unavailable', 'O+': 'available', 'O-': 'unavailable' },
    lastUpdated: '1 hr ago',
  },
  {
    id: 6, name: 'Grandview Medical Center', address: '405 W Grand Ave, Dayton, OH 45405',
    phone: '(937) 723-3200', hours: 'Open 24/7', rating: 4.0, beds: 195,
    lat: 39.7721, lng: -84.2115, verified: true,
    stock: { 'A+': 'low', 'A-': 'low', 'B+': 'low', 'B-': 'unavailable', 'AB+': 'available', 'AB-': 'low', 'O+': 'available', 'O-': 'unavailable' },
    lastUpdated: '15 mins ago',
  },
];

export const DONORS = [
  { id: 1, name: 'Rahul K.', initials: 'RK', bloodType: 'O-', lat: 39.7650, lng: -84.1820, distMi: 0.8, lastDonated: '2 months ago', available: true, verified: true, phone: '(937) 555-0101', age: 32, donations: 14 },
  { id: 2, name: 'Sarah P.', initials: 'SP', bloodType: 'A+', lat: 39.7621, lng: -84.1998, distMi: 1.1, lastDonated: '6 weeks ago', available: true, verified: true, phone: '(937) 555-0102', age: 28, donations: 7 },
  { id: 3, name: 'Marcus J.', initials: 'MJ', bloodType: 'B+', lat: 39.7532, lng: -84.1760, distMi: 2.0, lastDonated: '3 months ago', available: true, verified: false, phone: '(937) 555-0103', age: 41, donations: 22 },
  { id: 4, name: 'Aisha L.', initials: 'AL', bloodType: 'AB+', lat: 39.7480, lng: -84.1910, distMi: 2.7, lastDonated: '5 months ago', available: true, verified: true, phone: '(937) 555-0104', age: 35, donations: 9 },
  { id: 5, name: 'Tom N.', initials: 'TN', bloodType: 'O+', lat: 39.7700, lng: -84.2100, distMi: 3.2, lastDonated: '8 weeks ago', available: false, verified: true, phone: '(937) 555-0105', age: 29, donations: 5 },
  { id: 6, name: 'Priya R.', initials: 'PR', bloodType: 'A-', lat: 39.7820, lng: -84.1600, distMi: 4.0, lastDonated: '4 months ago', available: true, verified: true, phone: '(937) 555-0106', age: 38, donations: 18 },
  { id: 7, name: 'David M.', initials: 'DM', bloodType: 'B-', lat: 39.7400, lng: -84.2200, distMi: 5.1, lastDonated: '7 weeks ago', available: true, verified: false, phone: '(937) 555-0107', age: 45, donations: 31 },
  { id: 8, name: 'Julia W.', initials: 'JW', bloodType: 'AB-', lat: 39.7900, lng: -84.1400, distMi: 6.3, lastDonated: '3 months ago', available: true, verified: true, phone: '(937) 555-0108', age: 27, donations: 4 },
  { id: 9, name: 'Carlos M.', initials: 'CM', bloodType: 'O-', lat: 39.7550, lng: -84.2050, distMi: 2.4, lastDonated: '5 weeks ago', available: true, verified: true, phone: '(937) 555-0109', age: 33, donations: 11 },
  { id: 10, name: 'Nina B.', initials: 'NB', bloodType: 'O+', lat: 39.7680, lng: -84.1700, distMi: 1.6, lastDonated: '10 weeks ago', available: true, verified: true, phone: '(937) 555-0110', age: 24, donations: 3 },
];
