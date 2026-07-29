export const countries = [
  {
    id: 3,
    name: "Pilipinas",
    city: "La Union",
    imageUrl: Object.values(
      import.meta.glob<string>("../assets/images/la-union-pilipinas/*.webp", {
        eager: true,
        query: "?url",
        import: "default",
      }),
    ),
  },
  {
    id: 5,
    name: "Pilipinas",
    city: "Palawan",
    imageUrl: Object.values(
      import.meta.glob<string>("../assets/images/palawan-pilipinas/*.webp", {
        eager: true,
        query: "?url",
        import: "default",
      }),
    ),
  },
  {
    id: 6,
    name: "Pilipinas",
    city: "Pampanga",
    imageUrl: Object.values(
      import.meta.glob<string>("../assets/images/pampanga-pilipinas/*.webp", {
        eager: true,
        query: "?url",
        import: "default",
      }),
    ),
  },
  {
    id: 1,
    name: "Pilipinas",
    city: "Bacolod",
    imageUrl: Object.values(
      import.meta.glob<string>("../assets/images/bacolod-pilipinas/*.webp", {
        eager: true,
        query: "?url",
        import: "default",
      }),
    ),
  },
  {
    id: 2,
    name: "Pilipinas",
    city: "Iloilo",
    imageUrl: Object.values(
      import.meta.glob<string>("../assets/images/iloilo-pilipinas/*.webp", {
        eager: true,
        query: "?url",
        import: "default",
      }),
    ),
  },
  {
    id: 4,
    name: "Pilipinas",
    city: "Laguna",
    imageUrl: Object.values(
      import.meta.glob<string>("../assets/images/laguna-pilipinas/*.webp", {
        eager: true,
        query: "?url",
        import: "default",
      }),
    ),
  },
  {
    id: 7,
    name: "Indonesia",
    city: "Bali",
    imageUrl: Object.values(
      import.meta.glob<string>("../assets/images/bali-indonesia/*.webp", {
        eager: true,
        query: "?url",
        import: "default",
      }),
    ),
  },
  {
    id: 8,
    name: "Malaysia",
    city: "Kuala Lumpur",
    imageUrl: Object.values(
      import.meta.glob<string>(
        "../assets/images/kuala-lumpur-malaysia/*.webp",
        {
          eager: true,
          query: "?url",
          import: "default",
        },
      ),
    ),
  },
  {
    id: 9,
    name: "Malaysia",
    city: "Penang",
    imageUrl: Object.values(
      import.meta.glob<string>("../assets/images/penang-malaysia/*.webp", {
        eager: true,
        query: "?url",
        import: "default",
      }),
    ),
  },
  {
    id: 10,
    name: "Singapore",
    city: "Singapore",
    imageUrl: Object.values(
      import.meta.glob<string>("../assets/images/singapore/*.webp", {
        eager: true,
        query: "?url",
        import: "default",
      }),
    ),
  },
  {
    id: 11,
    name: "Taiwan",
    city: "Taipei",
    imageUrl: Object.values(
      import.meta.glob<string>("../assets/images/taipei-taiwan/*.webp", {
        eager: true,
        query: "?url",
        import: "default",
      }),
    ),
  },
];

export const uniqueCountryName = [
  ...new Set(countries.map((country) => country.name)),
];
