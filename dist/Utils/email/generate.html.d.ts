interface EmailTemplateData {
    firstName: string;
    code: string;
}
export declare const confirmEmailTemplate: ({ firstName, code, }: EmailTemplateData) => string;
export declare const forgotPasswordTemplate: ({ firstName, code, }: EmailTemplateData) => string;
export {};
//# sourceMappingURL=generate.html.d.ts.map