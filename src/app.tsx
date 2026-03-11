import Router from '@/core/routes';
import store, { persistor } from '@/core/store';
import ConfigProviderAntd from '@/core/styles/config-antd';
import { client } from '@/core/utils/query.utils';
import { QueryClientProvider } from '@tanstack/react-query';
import { Provider } from 'react-redux';
import { RouterProvider } from 'react-router-dom';
import { PersistGate } from 'redux-persist/integration/react';
import { MessageProvider } from './core/hooks/use-message-context';

function App() {
  return (
    <QueryClientProvider client={client}>
      <Provider store={store}>
        <PersistGate loading={null} persistor={persistor}>
          <ConfigProviderAntd>
            <MessageProvider>
              <RouterProvider router={Router} />
            </MessageProvider>
          </ConfigProviderAntd>
        </PersistGate>
      </Provider>
    </QueryClientProvider>
  );
}

export default App;
