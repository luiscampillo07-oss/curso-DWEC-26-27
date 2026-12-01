export type Day = {
  readonly id: number;
  name: 'Lun' | 'Mar' | 'Mié' | 'Jue' | 'Vie' | 'Sáb' | 'Dom';
  max: number;
  min: number;
  rain: boolean;
};
