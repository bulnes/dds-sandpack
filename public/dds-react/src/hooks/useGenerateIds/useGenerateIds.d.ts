/**
 * A hook that can be used to create a main id and multiple id's derived from the main id
 */
export declare function useGenerateIds(mainId?: string, derivedIds?: {
    key: string;
    id: string;
}[], componentName?: string): {
    [key: string]: string;
};
