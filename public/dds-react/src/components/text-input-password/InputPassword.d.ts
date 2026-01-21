import { Localization } from '../../../core/components/input-password/input-password.types';
import { DDSInputPasswordAPI } from './InputPassword.types';

declare const DDSInputPassword: import('react').ForwardRefExoticComponent<Omit<import('..').DDSInputProps, "type" | "icon"> & {
    localization?: Localization;
} & import('react').RefAttributes<DDSInputPasswordAPI>>;
export default DDSInputPassword;
