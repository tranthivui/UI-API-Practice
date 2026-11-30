export type UserInfo={
    name: string,
    profileLink: string
};

export const UserInfoList=[
    {name: "name: user1", profileLink: "View profile"},
    {name: "name: user2", profileLink: "View profile"},
    {name: "name: user3", profileLink: "View profile"}
] satisfies UserInfo[];