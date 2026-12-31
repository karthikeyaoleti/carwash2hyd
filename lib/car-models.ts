export type CarBrandEntry = {
  brand: string;
  models: readonly string[];
};

/**
 * Curated list of popular Indian-market passenger car brands and models.
 * Update this list directly to add or retire brands/models served by /api/car-models.
 */
export const carBrandCatalog: readonly CarBrandEntry[] = [
  {
    brand: "Maruti Suzuki",
    models: [
      "Alto K10",
      "S-Presso",
      "Celerio",
      "Wagon R",
      "Ignis",
      "Swift",
      "Dzire",
      "Baleno",
      "Fronx",
      "Brezza",
      "Ertiga",
      "XL6",
      "Ciaz",
      "Grand Vitara",
      "Jimny",
      "Invicto",
    ],
  },
  {
    brand: "Hyundai",
    models: [
      "Grand i10 Nios",
      "Aura",
      "i20",
      "i20 N Line",
      "Exter",
      "Venue",
      "Verna",
      "Creta",
      "Creta N Line",
      "Alcazar",
      "Tucson",
      "Ioniq 5",
    ],
  },
  {
    brand: "Tata",
    models: [
      "Tiago",
      "Tiago EV",
      "Tigor",
      "Tigor EV",
      "Altroz",
      "Punch",
      "Punch EV",
      "Nexon",
      "Nexon EV",
      "Curvv",
      "Curvv EV",
      "Harrier",
      "Safari",
    ],
  },
  {
    brand: "Mahindra",
    models: [
      "Bolero",
      "Bolero Neo",
      "XUV 3XO",
      "XUV400 EV",
      "Thar",
      "Thar Roxx",
      "Scorpio Classic",
      "Scorpio-N",
      "XUV700",
      "BE 6",
      "XEV 9e",
    ],
  },
  {
    brand: "Toyota",
    models: [
      "Glanza",
      "Urban Cruiser Taisor",
      "Rumion",
      "Urban Cruiser Hyryder",
      "Innova Crysta",
      "Innova Hycross",
      "Fortuner",
      "Fortuner Legender",
      "Camry",
      "Vellfire",
    ],
  },
  {
    brand: "Honda",
    models: ["Amaze", "City", "City e:HEV", "Elevate"],
  },
  {
    brand: "Kia",
    models: ["Sonet", "Syros", "Seltos", "Carens", "Carnival", "EV6"],
  },
  {
    brand: "Volkswagen",
    models: ["Polo", "Vento", "Taigun", "Virtus", "Tiguan"],
  },
  {
    brand: "Skoda",
    models: ["Kylaq", "Kushaq", "Slavia", "Kodiaq", "Superb"],
  },
  {
    brand: "Renault",
    models: ["Kwid", "Triber", "Kiger"],
  },
  {
    brand: "Nissan",
    models: ["Magnite", "X-Trail"],
  },
  {
    brand: "MG",
    models: [
      "Comet EV",
      "Astor",
      "Hector",
      "Hector Plus",
      "Windsor EV",
      "ZS EV",
      "Gloster",
    ],
  },
  {
    brand: "BMW",
    models: [
      "2 Series Gran Coupe",
      "3 Series",
      "5 Series",
      "7 Series",
      "X1",
      "X3",
      "X5",
      "X7",
      "iX1",
      "i4",
    ],
  },
  {
    brand: "Mercedes-Benz",
    models: [
      "A-Class",
      "C-Class",
      "E-Class",
      "S-Class",
      "GLA",
      "GLC",
      "GLE",
      "GLS",
      "EQB",
      "EQS",
    ],
  },
  {
    brand: "Audi",
    models: ["A4", "A6", "A8 L", "Q3", "Q3 Sportback", "Q5", "Q7", "Q8", "e-tron"],
  },
];
