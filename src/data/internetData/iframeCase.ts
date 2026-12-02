export type iFrameInfo={
    iframeName: string,
    iframeText: string,
    parent?:string
};

export const listIframeInfo=[
    {iframeName: "frame-left", iframeText:"LEFT", parent: "frame-top"},
    {iframeName: "frame-middle", iframeText:"MIDDLE", parent: "frame-top"},
    {iframeName: "frame-right", iframeText:"RIGHT", parent: "frame-top"},
    {iframeName: "frame-bottom", iframeText:"BOTTOM"},
] satisfies iFrameInfo[];