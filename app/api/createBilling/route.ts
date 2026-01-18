// pages/api/createBilling.js

import { NextRequest, NextResponse } from "next/server";
import { saveWebhookData } from "@/lib/webhook-store";

export async function POST(req: NextRequest) {
    const apiKey = 'abc_dev_NTUGaAx2wXLYEejZTK32NnbN';
    const url = 'https://api.abacatepay.com/v1/billing/create';

    const origin = req.nextUrl.origin;

    const data = {
      frequency: 'ONE_TIME',
      methods: ['PIX'],
      products: [
        {
          externalId: 'prod-1234',
          name: 'Assinatura de Programa Fitness',
          description: 'Acesso ao programa fitness premium por 1 mês.',
          quantity: 1,
          price: 2000, // Preço em centavos (R$20.00)
        },
      ],
      returnUrl: `${origin}/billing`,
      completionUrl: `${origin}/completion`,
      customer: {
        name: 'Daniel Lima',
        cellphone: '82991661951',
        email: 'daniel_lima@abacatepay.com',
        taxId: '71114240427',
      },
    };

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`,
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const responseData = await response.json();
      console.log('Cobrança Criada:', responseData);

      // Mock a webhook event structure for testing
      const mockWebhookEvent = {
        event: 'billing.paid',
        data: {
            billing: responseData.data
        }
      };
      saveWebhookData(mockWebhookEvent);

      return NextResponse.json(responseData);
    } catch (error) {
      console.error('Erro ao criar cobrança:', error);
      return NextResponse.json({ error: 'Erro ao criar cobrança' });
    }
}
