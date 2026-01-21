import { Localization } from './FileInput.types';

export declare const defaultProps: {
    maxFileCount: number;
    maxFileSize: number;
};
export declare const componentClasses: {
    readonly buttonIcon: "dds__file-input__button-icon";
    readonly label: "dds__file-input__label";
    readonly srOnly: "dds__file-input--sr-only";
    readonly item: {
        readonly feedbackMessage: "dds__file-input__item__feedback__message";
        readonly nameMeasurer: "dds__file-input__item__name-measurer";
        readonly base: "dds__file-input__item";
        readonly text: "dds__file-input__item__text";
        readonly content: "dds__file-input__item__content";
        readonly name: "dds__file-input__item__name";
        readonly size: "dds__file-input__item__size";
        readonly uploading: "dds__file-input__item--uploading";
        readonly success: "dds__file-input__item--success";
        readonly error: "dds__file-input__item--error";
        readonly feedback: "dds__file-input__item__feedback";
        readonly feedbackIcon: "dds__file-input__item__feedback__icon";
        readonly close: "dds__file-input__item__close";
    };
    readonly base: "dds__file-input";
    readonly size: {
        readonly lg: "";
        readonly sm: "dds__file-input--sm";
    };
    readonly button: "dds__file-input__button";
    readonly control: "dds__file-input__control";
    readonly wrapper: "dds__file-input__wrapper";
    readonly helperText: "dds__file-input__helper-text";
    readonly errorText: "dds__error-text";
    readonly list: "dds__file-input__list";
    readonly srLabel: "dds__sr-only";
};
export declare const defaultLocalization: Required<Localization>;
