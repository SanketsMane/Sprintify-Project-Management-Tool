import { getMembersInWorkspaceQueryFn } from "@/lib/api";
import { useQuery } from "@tanstack/react-query";

const useGetWorkspaceMembers = (workspaceId: string) => {
  const query = useQuery({
    queryKey: ["members", workspaceId],
    queryFn: () => getMembersInWorkspaceQueryFn(workspaceId),
    staleTime: 5 * 60 * 1000, // 5 minutes instead of Infinity
    enabled: !!workspaceId, // Only run query if workspaceId is defined
  });
  return query;
};

export default useGetWorkspaceMembers;
