import {client} from '@/client/client.gen';
import {QueryClient, QueryClientProvider} from '@tanstack/react-query';
import qs from 'qs';

export function getContext() {
  const queryClient = new QueryClient();
  return {
    queryClient,
  };
}

client.setConfig({
  baseUrl: 'http://localhost:3000',
  querySerializer: qs.stringify,
});

export function Provider({
  children,
  queryClient,
}: {
  children: React.ReactNode;
  queryClient: QueryClient;
}) {
  return (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
}
