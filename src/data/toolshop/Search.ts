export type SearchCase = {
    keyword: string,
    expectEmpty: boolean
};

export const SearchCases = [
    { keyword: "pliers", expectEmpty: false },
    { keyword: "hammer", expectEmpty: false },
    { keyword: `zzz-${Date.now()}`, expectEmpty: true },
] satisfies SearchCase[];