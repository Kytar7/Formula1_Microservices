export interface Driver {
  id: number;
  name: string;
  nationality: string;
  age: number;
  teamName: string;
}

export type DriverPayload = Omit<Driver, 'id'>;


