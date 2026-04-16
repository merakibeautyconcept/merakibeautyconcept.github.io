'use client';

import { APIProvider, Map, AdvancedMarker, Pin } from '@vis.gl/react-google-maps';

const API_KEY =
  process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY ||
  process.env.GOOGLE_MAPS_PLATFORM_KEY ||
  (import.meta as any).env?.VITE_GOOGLE_MAPS_PLATFORM_KEY ||
  (globalThis as any).GOOGLE_MAPS_PLATFORM_KEY ||
  '';

const hasValidKey = Boolean(API_KEY) && API_KEY !== 'YOUR_API_KEY' && API_KEY !== '';

export default function GoogleMap() {
  if (!hasValidKey) {
    return (
      <div className="flex items-center justify-center h-[400px] md:h-[500px] bg-slate-100 dark:bg-slate-800 rounded-3xl border border-primary/20 p-8 text-center font-sans">
        <div className="max-w-md">
          <h2 className="text-xl font-bold mb-4 text-slate-900 dark:text-white">Google Maps API Key Required</h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
            <strong>Passo 1:</strong> <a href="https://console.cloud.google.com/google/maps-apis/credentials" target="_blank" rel="noopener" className="text-primary underline">Obter uma Chave de API</a>
          </p>
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-4"><strong>Passo 2:</strong> Adicione sua chave como um segredo no AI Studio:</p>
          <ul className="text-left text-xs text-slate-600 dark:text-slate-400 space-y-2 mb-4">
            <li>Abra <strong>Settings</strong> (ícone de engrenagem ⚙️, <strong>canto superior direito</strong>)</li>
            <li>Selecione <strong>Secrets</strong></li>
            <li>Digite <code>GOOGLE_MAPS_PLATFORM_KEY</code> como o nome do segredo, pressione <strong>Enter</strong></li>
            <li>Cole sua chave de API como o valor, pressione <strong>Enter</strong></li>
          </ul>
          <p className="text-xs text-slate-500 italic">O app será reconstruído automaticamente após você adicionar o segredo.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-[400px] md:h-[500px] rounded-3xl overflow-hidden shadow-2xl border border-primary/20">
      <APIProvider apiKey={API_KEY} version="weekly">
        <Map
          defaultCenter={{ lat: -5.188, lng: -37.344 }} // Mossoró - RN
          defaultZoom={15}
          mapId="DEMO_MAP_ID"
          {...({ internalUsageAttributionIds: ['gmp_mcp_codeassist_v1_aistudio'] } as any)}
          style={{ width: '100%', height: '100%' }}
        >
          <AdvancedMarker position={{ lat: -5.188, lng: -37.344 }}>
            <Pin background="#d4af35" glyphColor="#fff" borderColor="#201d12" />
          </AdvancedMarker>
        </Map>
      </APIProvider>
    </div>
  );
}
