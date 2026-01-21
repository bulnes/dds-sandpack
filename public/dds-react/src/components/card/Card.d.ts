import { DDSDefaultAPI } from '../../types/api.ts';
import { DDSCardProps } from './Card.types.ts';

declare const DDSCard: import('react').ForwardRefExoticComponent<DDSCardProps & import('react').RefAttributes<DDSDefaultAPI<HTMLDivElement>>>;
export default DDSCard;
