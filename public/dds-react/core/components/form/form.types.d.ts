import { densities, sizes } from './form';

export type Size = typeof sizes[keyof typeof sizes];
export type Density = typeof densities[keyof typeof densities];
