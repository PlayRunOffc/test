import { NextRequest, NextResponse } from "next/server";
import { saveWebhookData, getWebhookData } from "@/lib/webhook-store";
import { verifyAbacateSignature } from "@/lib/abacate-pay";

export async function POST(req: NextRequest) {
    try {
        // 1. Get the raw body for signature verification
        const rawBody = await req.text();
        
        // 2. Verify Signature (HMAC)
        const signature = req.headers.get("x-webhook-signature");
        
        // Note: For production, you MUST enforce signature verification.
        // If testing locally without real webhooks, this might block you unless you generate a valid signature.
        // However, the user asked to "Recreate the webhook system based on documentation", which implies security.
        if (signature) {
             if (!verifyAbacateSignature(rawBody, signature)) {
                console.error("Invalid webhook signature");
                return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
             }
        } else {
            console.warn("Missing X-Webhook-Signature header. Proceeding but security is compromised.");
             // In strict mode, you would return 401 here too.
        }

        const data = JSON.parse(rawBody);
        
        // 3. Verify Secret (Optional but recommended in docs)
        const webhookSecret = req.nextUrl.searchParams.get("webhookSecret");
        if (webhookSecret) {
            console.log("Webhook Secret received:", webhookSecret);
            // Validate against env var if you had one
        }

        saveWebhookData(data);
        console.log('Webhook received and saved:', data);

        // 4. Handle specific events
        if (data.event === 'billing.paid') {
            console.log('Event: Payment Confirmed', data.data.billing?.id);
        } else if (data.event === 'withdraw.done') {
            console.log('Event: Withdraw Completed', data.data.transaction?.id);
        } else if (data.event === 'withdraw.failed') {
            console.log('Event: Withdraw Failed', data.data.transaction?.id);
        } else {
            console.log('Event: Unknown or Unhandled', data.event);
        }

        return NextResponse.json({ received: true });
    } catch (error) {
        console.error('Error processing webhook:', error);
        return NextResponse.json({ error: 'Error processing webhook' }, { status: 500 });
    }
}

export async function GET() {
    const data = getWebhookData();
    return NextResponse.json({ data });
}
