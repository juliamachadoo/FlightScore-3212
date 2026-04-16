export interface Flight {
  id: string;
  airline: string;
  airlineCode: string;
  flightNumber: string;
  origin: string;
  originCity: string;
  destination: string;
  destinationCity: string;
  date: string;
  fareClass: string;
  pnr: string;
  etkt: string;
  status: "credited" | "uncredited" | "pending" | "expired";
  milesBase: number;
  milesBonus: number;
  milesTotal: number;
  eqm: number;
  creditDeadline: string;
  program: string;
  daysUntilDeadline?: number;
}

export interface Alert {
  id: string;
  type: "deadline_7d" | "deadline_3d" | "deadline_1d" | "uncredited" | "success";
  title: string;
  message: string;
  date: string;
  flightId?: string;
  read: boolean;
}

export const FLIGHTS: Flight[] = [
  {
    id: "f1",
    airline: "LATAM",
    airlineCode: "LA",
    flightNumber: "LA3045",
    origin: "GRU",
    originCity: "São Paulo",
    destination: "GIG",
    destinationCity: "Rio de Janeiro",
    date: "2026-04-08",
    fareClass: "Y",
    pnr: "GHT7K2",
    etkt: "957-4810293847",
    status: "credited",
    milesBase: 358,
    milesBonus: 179,
    milesTotal: 537,
    eqm: 358,
    creditDeadline: "2026-07-08",
    program: "LATAM Pass",
    daysUntilDeadline: 85
  },
  {
    id: "f2",
    airline: "Gol",
    airlineCode: "G3",
    flightNumber: "G31782",
    origin: "GRU",
    originCity: "São Paulo",
    destination: "BSB",
    destinationCity: "Brasília",
    date: "2026-04-01",
    fareClass: "L",
    pnr: "PXM3A9",
    etkt: "254-9203847162",
    status: "uncredited",
    milesBase: 872,
    milesBonus: 0,
    milesTotal: 872,
    eqm: 436,
    creditDeadline: "2026-04-17",
    program: "Smiles",
    daysUntilDeadline: 3
  },
  {
    id: "f3",
    airline: "Azul",
    airlineCode: "AD",
    flightNumber: "AD4421",
    origin: "VCP",
    originCity: "Campinas",
    destination: "FOR",
    destinationCity: "Fortaleza",
    date: "2026-03-22",
    fareClass: "X",
    pnr: "WQN8B1",
    etkt: "568-1038472651",
    status: "uncredited",
    milesBase: 1543,
    milesBonus: 0,
    milesTotal: 1543,
    eqm: 771,
    creditDeadline: "2026-04-15",
    program: "TudoAzul",
    daysUntilDeadline: 1
  },
  {
    id: "f4",
    airline: "LATAM",
    airlineCode: "LA",
    flightNumber: "LA8091",
    origin: "GRU",
    originCity: "São Paulo",
    destination: "MIA",
    destinationCity: "Miami",
    date: "2026-03-10",
    fareClass: "K",
    pnr: "ZRV4L7",
    etkt: "957-2938471605",
    status: "credited",
    milesBase: 4721,
    milesBonus: 2360,
    milesTotal: 7081,
    eqm: 4721,
    creditDeadline: "2026-06-10",
    program: "LATAM Pass",
    daysUntilDeadline: 57
  },
  {
    id: "f5",
    airline: "Gol",
    airlineCode: "G3",
    flightNumber: "G34410",
    origin: "POA",
    originCity: "Porto Alegre",
    destination: "GRU",
    destinationCity: "São Paulo",
    date: "2026-02-14",
    fareClass: "V",
    pnr: "HNK2P5",
    etkt: "254-7182039465",
    status: "pending",
    milesBase: 1128,
    milesBonus: 564,
    milesTotal: 1692,
    eqm: 564,
    creditDeadline: "2026-05-14",
    program: "Smiles",
    daysUntilDeadline: 30
  },
  {
    id: "f6",
    airline: "Azul",
    airlineCode: "AD",
    flightNumber: "AD2277",
    origin: "GRU",
    originCity: "São Paulo",
    destination: "REC",
    destinationCity: "Recife",
    date: "2026-01-30",
    fareClass: "W",
    pnr: "TMU6C3",
    etkt: "568-4920183746",
    status: "expired",
    milesBase: 2103,
    milesBonus: 0,
    milesTotal: 0,
    eqm: 0,
    creditDeadline: "2026-04-30",
    program: "TudoAzul",
    daysUntilDeadline: -14
  },
];

export const ALERTS: Alert[] = [
  {
    id: "a1",
    type: "deadline_1d",
    title: "Prazo crítico — 1 dia",
    message: "AD4421 VCP→FOR expira amanhã. Solicite crédito retroativo agora.",
    date: "2026-04-14",
    flightId: "f3",
    read: false
  },
  {
    id: "a2",
    type: "deadline_3d",
    title: "Prazo se aproximando — 3 dias",
    message: "G31782 GRU→BSB expira em 3 dias. Clique para solicitar crédito.",
    date: "2026-04-14",
    flightId: "f2",
    read: false
  },
  {
    id: "a3",
    type: "uncredited",
    title: "Voo não creditado detectado",
    message: "G31782 GRU→BSB (01/04) ainda não foi creditado no Smiles.",
    date: "2026-04-13",
    flightId: "f2",
    read: false
  },
  {
    id: "a4",
    type: "success",
    title: "Milhas creditadas com sucesso",
    message: "LA3045 GRU→GIG: 537 milhas creditadas no LATAM Pass.",
    date: "2026-04-10",
    flightId: "f1",
    read: true
  },
  {
    id: "a5",
    type: "uncredited",
    title: "Voo importado sem crédito",
    message: "AD2277 GRU→REC (30/01) — prazo expirou. Milhas perdidas.",
    date: "2026-04-08",
    flightId: "f6",
    read: true
  }
];

export const FARE_MULTIPLIERS: Record<string, Record<string, number>> = {
  "LATAM": { "Y": 150, "B": 150, "M": 100, "H": 100, "K": 50, "Q": 50, "N": 50, "L": 25, "V": 25, "X": 0, "W": 0 },
  "Gol": { "Y": 100, "C": 100, "J": 100, "D": 75, "I": 75, "Z": 75, "U": 50, "E": 50, "T": 50, "Q": 25, "L": 25, "V": 25, "X": 0 },
  "Azul": { "Y": 150, "J": 150, "C": 150, "D": 100, "Z": 100, "S": 75, "A": 75, "X": 50, "W": 50, "M": 25, "L": 25, "K": 0, "V": 0 },
};

export const STATS = {
  totalMiles: 148270,
  milesThisYear: 32480,
  uncreditedFlights: 2,
  pendingFlights: 1,
  milesAtRisk: 2415,
  upcomingDeadlines: 2,
  totalFlights: 6,
  creditedFlights: 2,
  expiredFlights: 1,
};
