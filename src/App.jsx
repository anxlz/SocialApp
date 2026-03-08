import { RouterProvider } from "react-router";
import { router } from "./Routing/routes";
import { Bounce, ToastContainer } from "react-toastify";
import AuthProvider from "./components/Context/AuthContext";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Offline, Online } from "react-detect-offline";
import { Alert } from "@heroui/react";

const queryClient = new QueryClient();

function App() {
  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        transition={Bounce}
      />
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          <RouterProvider router={router} />
        </AuthProvider>
      </QueryClientProvider>

      <Offline>
        <Alert className="fixed top-20 right-4 w-auto" color="danger" title={"No internet connection ❌"}/>
      </Offline>
    </>
  );
}

export default App;
