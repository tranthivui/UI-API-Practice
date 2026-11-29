export type iFrameInfo={
    iframeName: string,
    iframeText?: string
};

export const listIframeInfo=[
    {iframeName: "frame-top"},
    {iframeName: "frame-left", iframeText:"LEFT"},
    {iframeName: "frame-middle", iframeText:"MIDDLE"},
    {iframeName: "frame-right", iframeText:"RIGHT"},
    {iframeName: "frame-bottom", iframeText:"BOTTOM"},
] satisfies iFrameInfo[];