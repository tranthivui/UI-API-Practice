export type UserInfo={
    name: string,
    profilePath: string
};

export const hoverCases=[
    {name: "name: user1", profilePath: "/users/1"},
    {name: "name: user2", profilePath: "/users/2"},
    {name: "name: user3", profilePath: "/users/3"}
] satisfies UserInfo[];