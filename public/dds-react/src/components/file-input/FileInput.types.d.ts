import { DDSDefaultAPI } from '../../types/api';
import { DDSErrorMessageProps } from '../error-message/ErrorMessage.types';
import { DDSHelperTextProps } from '../helper-text/HelperText.types';
import { DDSLabelProps } from '../label/Label.types';
import { InputHTMLAttributes } from 'react';
import { Size, Status } from '../../../core/components/file-input/file-input.types';

export interface DDSFileInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
    errorMessage?: DDSErrorMessageProps["children"] | DDSErrorMessageProps;
    helperText?: DDSHelperTextProps["children"] | DDSHelperTextProps;
    inactive?: boolean;
    label?: DDSLabelProps["children"] | DDSLabelProps;
    localization?: Localization;
    maxFileCount?: number;
    maxFileSize?: number;
    onErrorChange?: (errorMessage: string) => void;
    onFilesChange?: (files: File[]) => void;
    size?: Size;
}
export interface DDSFileInputAPI extends DDSDefaultAPI<HTMLInputElement> {
    setFileState: (params: SetFileStateParams) => void;
}
export interface SetFileStateParams {
    index?: number;
    file?: File;
    state: Status;
    message?: string;
}
export interface Localization {
    browseButtonLabel?: string;
    errorMessageFileType?: string;
    errorMessageMaxFileCount?: string;
    errorMessageMaxFileSize?: string;
    fileErrorMessage?: string;
    fileErrorMessageFileType?: string;
    fileErrorMessageMaxFileCount?: string;
    fileErrorMessageMaxFileSize?: string;
    srFileRemovedDescription?: string;
    srFileAddedDescription?: string;
    srRemoveFileButton?: string;
    successMessage?: string;
    uploadingMessage?: string;
}
interface InternalFileBase extends Pick<File, "name" | "size" | "type"> {
    customMessage?: string;
    id: number;
    fileReference: File;
    state: Status;
}
interface InternalFileValid extends InternalFileBase {
    hasError: false;
    componentErrorMessage?: string;
    fileErrorMessage?: string;
}
interface InternalFileInvalid extends InternalFileBase {
    hasError: true;
    componentErrorMessage: string;
    fileErrorMessage: string;
}
export type InternalFile = InternalFileValid | InternalFileInvalid;
export {};
