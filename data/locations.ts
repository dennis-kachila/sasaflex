export interface Location {
  name: string;
  address: string;
  phone: string;
  email: string;
  hours: string;
  coordinates?: {
    lat: number;
    lng: number;
  };
}

export const location: Location = {
  name: "SasaFlex Electronics Repair",
  address: "Kenyatta University, KM Market, Transformer, at Frankey's Cyber",
  phone: "+254758314508",
  email: "sasaflexrepairs@gmail.com",
  hours: "Mon-Sat: 8:00 AM - 8:00 PM, Sun: 10:00 AM - 6:00 PM",
  coordinates: {
    lat: -1.1718,
    lng: 36.9344,
  },
};

export const socialMedia = {
  facebook: "https://facebook.com/sasaflex",
  instagram: "https://instagram.com/sasaflex",
  twitter: "https://twitter.com/sasaflex",
};
