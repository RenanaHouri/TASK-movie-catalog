import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { AuthProvider } from "./auth";
import ProtectedRoute from "./components/ProtectedRoute";
import PublicOnlyRoute from "./components/PublicOnlyRoute";
import Login from "./pages/Login";
import './index.css'
import { createBrowserRouter,RouterProvider } from 'react-router'
import Layout from './components/Layout'
import Home from './pages/Home'
import Movies from './pages/Movies'
import MovieDetails from './pages/MovieDetails'
import NotFound from './pages/NotFound'
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

const queryClient = new QueryClient();

const router = createBrowserRouter([
    {
        path: "/",
        element: <Layout />,
        children: [
            {
                index: true,
                element: <Home />
            },
            {
                element: <ProtectedRoute />,
                children: [
                    {
                        path: "movies",
                        element: <Movies />
                    },
                    {
                        path: "movies/:id",
                        element: <MovieDetails />
                    }
                ]
            },
            {
                element: <PublicOnlyRoute />,
                children: [
                    {
                        path: "login",
                        element: <Login />
                    }
                ]
            },
            {
                path: "*",
                element: <NotFound />
            }
        ]
    }
]);


createRoot(document.getElementById('root')).render(
    <StrictMode>
        <QueryClientProvider client={queryClient}>
            <AuthProvider>
                <RouterProvider router={router} />
            </AuthProvider>

            <ReactQueryDevtools />
        </QueryClientProvider>
    </StrictMode>
);