export type DummyShop = {
  id: string;
  name: string;
  service: string;
  rating: number;
  latitude: number;
  longitude: number;
};

export const DUMMY_SHOPS: DummyShop[] = [
  {
    id: "1",
    name: "Ali Electric Works",
    service: "Motor Repair",
    rating: 4.6,
    latitude: 24.7998,
    longitude: 67.0589,
  },
  {
    id: "2",
    name: "Phase 5 Motor Services",
    service: "Wiring",
    rating: 4.3,
    latitude: 24.7982,
    longitude: 67.0621,
  },
  {
    id: "3",
    name: "DHA Solar Experts",
    service: "Solar/Inverter",
    rating: 4.8,
    latitude: 24.7974,
    longitude: 67.0600,
  },
];
