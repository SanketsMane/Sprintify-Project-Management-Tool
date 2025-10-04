import { DashboardSkeleton } from "@/components/skeleton-loaders/dashboard-skeleton";
import { getCurrentUserQueryFn } from "@/lib/api";
import { useQuery } from "@tanstack/react-query";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { isAuthRoute } from "./common/routePaths";

const AuthRoute = () => {
  const location = useLocation();
  const _isAuthRoute = isAuthRoute(location.pathname);
  
  // Get current user data
  const { data: authData, isLoading } = useQuery({
    queryKey: ["authUser"],
    queryFn: getCurrentUserQueryFn,
    staleTime: 0,
    retry: (failureCount, error: any) => {
      if (error?.response?.status === 401) {
        return false;
      }
      return failureCount < 2;
    },
    retryDelay: 1000,
  });
  
  const user = authData?.user;

  if (isLoading) return <DashboardSkeleton />;

  // If user is authenticated and trying to access auth pages, redirect to workspace
  if (user && _isAuthRoute) {
    return <Navigate to={`/workspace/${user.currentWorkspace?._id}`} replace />;
  }

  // Show the auth page content
  return <Outlet />;
};

export default AuthRoute;
