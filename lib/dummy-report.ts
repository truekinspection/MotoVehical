export type DummyReport = {
  vin: string;
  name: string;
  email: string;
  phone: string;
  vehicle: {
    year: number;
    make: string;
    model: string;
    trim: string;
    body: string;
    engine: string;
    drivetrain: string;
    fuel: string;
  };
  summary: {
    owners: number;
    accidents: number;
    recalls: number;
    titleBrands: string[];
    theftRecords: number;
    lastOdometer: number;
    marketValue: number;
  };
  odometer: { date: string; reading: number; source: string }[];
  ownership: {
    owner: string;
    type: string;
    state: string;
    purchased: string;
    duration: string;
    lastOdometer: number;
  }[];
  titles: { date: string; state: string; brand: string; source: string }[];
  accidents: {
    date: string;
    type: string;
    severity: string;
    airbags: string;
    estimate: string;
  }[];
  recalls: { id: string; campaign: string; status: string; date: string }[];
};

export const DEMO_VIN = "1HGCM82633A004352";

export function createDummyReport(input: {
  vin: string;
  name: string;
  email: string;
  phone: string;
}): DummyReport {
  return {
    vin: input.vin.toUpperCase(),
    name: input.name,
    email: input.email,
    phone: input.phone,
    vehicle: {
      year: 2019,
      make: "Porsche",
      model: "911",
      trim: "Carrera S",
      body: "Coupe",
      engine: "3.0L Twin-Turbo H6",
      drivetrain: "RWD",
      fuel: "Gasoline",
    },
    summary: {
      owners: 2,
      accidents: 1,
      recalls: 2,
      titleBrands: ["Clean"],
      theftRecords: 0,
      lastOdometer: 41280,
      marketValue: 98450,
    },
    odometer: [
      { date: "2025-11-02", reading: 41280, source: "Inspection" },
      { date: "2024-06-18", reading: 33840, source: "Service record" },
      { date: "2022-09-04", reading: 21410, source: "Title event" },
      { date: "2019-08-12", reading: 12, source: "Dealer delivery" },
    ],
    ownership: [
      {
        owner: "1st Owner",
        type: "Personal",
        state: "California",
        purchased: "2019",
        duration: "3 years",
        lastOdometer: 21410,
      },
      {
        owner: "2nd Owner",
        type: "Personal",
        state: "Texas",
        purchased: "2022",
        duration: "3+ years",
        lastOdometer: 41280,
      },
    ],
    titles: [
      {
        date: "2022-09-04",
        state: "TX",
        brand: "Clean",
        source: "NMVTIS",
      },
      {
        date: "2019-08-12",
        state: "CA",
        brand: "Clean",
        source: "NMVTIS",
      },
    ],
    accidents: [
      {
        date: "2021-03-15",
        type: "Minor collision",
        severity: "Low",
        airbags: "Not deployed",
        estimate: "$2,450",
      },
    ],
    recalls: [
      {
        id: "NHTSA-21V-884",
        campaign: "Fuel pump module inspection",
        status: "Remedy available",
        date: "2021-11-10",
      },
      {
        id: "NHTSA-23V-112",
        campaign: "Airbag control unit software",
        status: "Open",
        date: "2023-02-28",
      },
    ],
  };
}

export function isValidVin(vin: string) {
  return /^[A-HJ-NPR-Z0-9]{17}$/.test(vin.trim().toUpperCase());
}

export const REPORT_STORAGE_KEY = "motov-dummy-report";
