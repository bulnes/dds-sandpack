import { InternalFile, Localization } from '../FileInput.types';

export interface DDSFileInputItemProps {
    file: InternalFile;
    removeFile: (internalFileIndex: number) => void;
    mergedLocalization: Required<Localization>;
}
