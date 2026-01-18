import { NextRequest, NextResponse } from "next/server";

let lastWebhookData: any = null;

export async function POST(req: NextRequest) {
    try {
        const data = await req.json();
        lastWebhookData = data;
        console.log('Webhook received:', data);

        if (data.type === 'payment.paid') {
            console.log('Pagamento confirmado');
        } else if (data.type === 'payment.failed') {
            console.log('Pagamento falhou');
        }

        return NextResponse.json({ message: 'Webhook received' });
    } catch (error) {
        console.error('Error processing webhook:', error);
        return NextResponse.json({ error: 'Error processing webhook' }, { status: 500 });
    }
}

export async function GET() {
    return NextResponse.json({ data: lastWebhookData });
}
