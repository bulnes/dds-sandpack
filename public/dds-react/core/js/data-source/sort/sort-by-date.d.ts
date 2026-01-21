/**
 * Sort the indicated column to sort by date
 *
 * @param {number} index Column to be sorted
 * @param {SortTypes} sortType The sort direction that will be used
 * @returns {() => number} Callback containing the sort logic
 */
export declare const sortByDate: (index?: number, sortType?: import('./sort.types').SortTypes) => (a: any, b: any) => 0 | 1 | -1;
