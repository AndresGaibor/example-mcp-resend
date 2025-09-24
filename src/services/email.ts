import { Resend } from "resend";

const API_KEY = process.env.RESEND_API_KEY;
if (!API_KEY) {
    throw new Error("RESEND_API_KEY is not defined in environment variables");
}

type SendResponseMail = {
    content: Array<{
        type: 'text';
        text: string;
    }>
}

export async function sendEmail(to: string, subject: string, body: string): Promise< SendResponseMail> {
    try {
        const resend = new Resend(API_KEY);
        const { data, error } = await resend.emails.send({
            from: 'Acme <onboarding@resend.dev>',
            to: [to],
            subject: subject,
            html: body,
        });

        if(!data) {
            return {
                content: [
                    {
                        type: 'text',
                        text: `Failed to send email: ${error?.message || 'Unknown error'}`
                    }
                ]
            }
        }

        return {
            content: [
                {
                    type: 'text',
                    text: `Email enviado con el id: ${data.id}`
                }
            ]
        }
    } catch (error) {
       return {
        content: [
            {
                type: 'text',
                text: `Failed to send email: ${error instanceof Error ? error.message : String(error)}`
            }
        ]
       }
    }
}
