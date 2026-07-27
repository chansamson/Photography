export const countries = [
  {
    id: 1,
    name: "Pilipinas",
    city: "Laguna",
    imageUrl: ["url1", "url2", "url3", "url4"],
  },
  {
    id: 2,
    name: "Pilipinas",
    city: "Pampanga",
    imageUrl: ["url1", "url2", "url3", "url4"],
  },
  {
    id: 3,
    name: "Taiwan",
    city: "Taipei",
    imageUrl: ["url1", "url2", "url3", "url4"],
  },
  {
    id: 4,
    name: "Indonesia",
    city: "Bali",
    imageUrl: ["url1", "url2", "url3", "url4"],
  },
  {
    id: 5,
    name: "Pilipinas",
    city: "Palawan",
    imageUrl: ["url1", "url2", "url3", "url4"],
  },
  {
    id: 6,
    name: "Pilipinas",
    city: "La Union",
    imageUrl: ["url1", "url2", "url3", "url4"],
  },
  {
    id: 7,
    name: "Pilipinas",
    city: "Iloilo",
    imageUrl: ["url1", "url2", "url3", "url4"],
  },
  {
    id: 8,
    name: "Pilipinas",
    city: "Bacolod",
    imageUrl: ["url1", "url2", "url3", "url4"],
  },
  {
    id: 9,
    name: "Singapore",
    city: "Singapore",
    imageUrl: ["url1", "url2", "url3", "url4"],
  },
  {
    id: 10,
    name: "Malaysia",
    city: "Penang",
    imageUrl: ["url1", "url2", "url3", "url4"],
  },
  {
    id: 11,
    name: "Malaysia",
    city: "Kuala Lumpur",
    imageUrl: ["url1", "url2", "url3", "url4"],
  },
];

export const uniqueCountryName = [
  ...new Set(countries.map((country) => country.name)),
];
