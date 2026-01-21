import { Localization } from './Table.types';

export declare const componentClasses: {
    readonly srOnly: "dds__table--sr-only";
    readonly thActionMenuSortLabel: "dds__th__action__sort__label";
    readonly base: "dds__table";
    readonly pin: {
        readonly base: "dds__table__col--pinned";
        readonly direction: {
            readonly start: {
                readonly anchor: "dds__table__col--pinned-start-anchor";
                readonly pinned: "dds__table__col--pinned-start";
            };
            readonly end: {
                readonly anchor: "dds__table__col--pinned-end-anchor";
                readonly pinned: "dds__table__col--pinned-end";
            };
        };
    };
    readonly cell: "dds__table__cell";
    readonly tableDynamicCol: "dds__dynamic-col";
    readonly kind: {
        readonly grid: "";
        readonly horizontal: "dds__table--horizontal";
        readonly "horizontal-alternating": "dds__table--horizontal-alternating";
        readonly "grid-alternating": "dds__table--grid-alternating";
        readonly freeform: "dds__table--freeform";
        readonly "freeform-alternating": "dds__table--freeform-alternating";
    };
    readonly density: {
        readonly compact: "dds__table--compact";
        readonly comfy: "dds__table--comfy";
    };
    readonly stickyHeader: "dds__table--sticky-header";
};
export declare const defaultLocalization: Localization;
