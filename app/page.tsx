'use client'

import { useRouter } from 'next/navigation';


export default function Home() {

  const router = useRouter();

  const handleCreateBilling = async () => {
    try {
      const response = await fetch('/api/createBilling', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const responseData = await response.json();
      console.log('Cobrança Criada:', responseData);
      // Redirecione o usuário ou faça algo com a resposta
      router.push(responseData.data.url);
    } catch (error) {
      console.error('Erro ao criar cobrança:', error);
    }
  };

  return (
    <button 
    className='bg-[#007bff] text-white px-4 py-2 rounded-md hover:bg-[#0056b3] active:bg-[#004080]'
    onClick={handleCreateBilling}>Criar Cobrança</button>
  );
}


