'use client';

import { useEffect, useState } from 'react';

export default function Completion() {
  const [webhookData, setWebhookData] = useState<any>(null);

  useEffect(() => {
    const fetchWebhookData = async () => {
      try {
        const response = await fetch('/api/webhook');
        if (response.ok) {
           const data = await response.json();
           if (data.data) {
             setWebhookData(data.data);
           }
        }
      } catch (error) {
        console.error('Erro ao buscar dados do webhook:', error);
      }
    };

    fetchWebhookData(); // Fetch immediately
    const intervalId = setInterval(fetchWebhookData, 2000); // Then poll every 2s

    return () => clearInterval(intervalId);
  }, []);

  return (
    <div className='bg-[#f8f9fa] p-8 rounded-md shadow-md'>
      <h1 className='text-3xl font-bold text-[#007bff]'>Completion</h1>
      <p className='mt-4 text-lg text-[#212529]'>
        Obrigado por sua compra! Sua transação foi processada com sucesso.
      </p>
      
      <div className="mt-8 p-4 bg-white rounded border border-gray-200">
        <h2 className="text-xl font-semibold mb-2">Status do Webhook:</h2>
        {webhookData ? (
          <pre className="bg-gray-100 p-4 rounded overflow-auto max-h-96 text-sm">
            {JSON.stringify(webhookData, null, 2)}
          </pre>
        ) : (
          <p className="text-gray-500 italic">Aguardando dados do webhook...</p>
        )}
      </div>
    </div>
  );
}
