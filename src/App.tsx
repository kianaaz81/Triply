import { RouterProvider } from "react-router-dom";

import { router } from "./router/router";

import QueryProvider from "./providers/QueryProvider";
import { SettingsProvider } from "./features/setting/context/SettingsContext";
import AppErrorBoundary from "./components/common/AppErrorBoundary";
import { SavedPlacesProvider } from "./features/saved-places/context/SavedPlacesContext";

function App() {
  return (
    <AppErrorBoundary>
      <QueryProvider>
        <SettingsProvider>
          <SavedPlacesProvider>
            <RouterProvider router={router} />
          </SavedPlacesProvider>
        </SettingsProvider>
      </QueryProvider>
    </AppErrorBoundary>
  );
}

export default App;