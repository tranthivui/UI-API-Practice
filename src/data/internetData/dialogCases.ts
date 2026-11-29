export type DialogCase = {
    name: string;
    button: string;                       
    type: "alert" | "confirm" | "prompt";
    message: string;
    action: "accept" | "dismiss";
    promptText?: string;
    result: string;                       
};

export const dialogCases = [
    { name: "alert OK", button: "Click for JS Alert", type: "alert", message: "I am a JS Alert", action: "accept", result: "You successfully clicked an alert" },
    { name: "confirm OK", button: "Click for JS Confirm", type: "confirm", message: "I am a JS Confirm", action: "accept", result: "You clicked: Ok" },
    { name: "confirm Cancel", button: "Click for JS Confirm", type: "confirm", message: "I am a JS Confirm", action: "dismiss", result: "You clicked: Cancel" },
    { name: "prompt with text", button: "Click for JS Prompt", type: "prompt", message: "I am a JS prompt", action: "accept", promptText: "AE08 hello", result: "You entered: AE08 hello" },
    { name: "prompt Cancel", button: "Click for JS Prompt", type: "prompt", message: "I am a JS prompt", action: "dismiss", result: "You entered: null" },
] satisfies DialogCase[];