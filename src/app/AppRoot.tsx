import { MantineProvider } from "@mantine/core";
import { RouterProvider } from "react-router";
import { ToastContainer } from "react-toastify";
import { router } from "./router";

/**
 * Application root. Touches no `window`/`document` at module scope, so the same
 * tree can be handed to `renderToString` for prerendering.
 */
function AppRoot() {
  return (
    <MantineProvider withGlobalStyles withNormalizeCSS>
      <RouterProvider router={router} />
      <ToastContainer />
    </MantineProvider>
  );
}

export default AppRoot;
