import { DDSInputProps } from '../text-input/Input.types.ts';
import { DDSDefaultAPI } from 'src/types/api.ts';
import { Localization } from '../../../core/components/input-password/input-password.types.ts';

export type DDSInputPasswordProps = Omit<DDSInputProps, "icon" | "type"> & {
    localization?: Localization;
};
export type DDSInputPasswordAPI = DDSDefaultAPI<HTMLInputElement>;
