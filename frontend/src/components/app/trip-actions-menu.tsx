import { useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api-client";
import { toast } from "sonner";
import { Check, Play, X, MoreHorizontal } from "lucide-react";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";

export function TripActionsMenu({ trip }: { trip: any }) {
  const queryClient = useQueryClient();

  const dispatchMut = useMutation({
    mutationFn: () => api.post(`/trips/${trip.id}/dispatch`),
    onSuccess: () => {
      toast.success("Trip dispatched");
      queryClient.invalidateQueries({ queryKey: ["trips"] });
      queryClient.invalidateQueries({ queryKey: ["vehicles"] });
      queryClient.invalidateQueries({ queryKey: ["drivers"] });
      queryClient.invalidateQueries({ queryKey: ["kpis"] });
    },
    onError: (err: any) => toast.error(err.message || "Failed to dispatch trip"),
  });

  const completeMut = useMutation({
    mutationFn: () => api.post(`/trips/${trip.id}/complete`, {
      actualDistance: trip.plannedDistance,
      actualRevenue: trip.estimatedRevenue,
    }),
    onSuccess: () => {
      toast.success("Trip completed");
      queryClient.invalidateQueries({ queryKey: ["trips"] });
      queryClient.invalidateQueries({ queryKey: ["vehicles"] });
      queryClient.invalidateQueries({ queryKey: ["drivers"] });
      queryClient.invalidateQueries({ queryKey: ["kpis"] });
    },
    onError: (err: any) => toast.error(err.message || "Failed to complete trip"),
  });

  const cancelMut = useMutation({
    mutationFn: () => api.post(`/trips/${trip.id}/cancel`),
    onSuccess: () => {
      toast.success("Trip cancelled");
      queryClient.invalidateQueries({ queryKey: ["trips"] });
      queryClient.invalidateQueries({ queryKey: ["vehicles"] });
      queryClient.invalidateQueries({ queryKey: ["drivers"] });
      queryClient.invalidateQueries({ queryKey: ["kpis"] });
    },
    onError: (err: any) => toast.error(err.message || "Failed to cancel trip"),
  });

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button size="icon" variant="ghost" className="h-8 w-8">
          <MoreHorizontal className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {trip.status === "DRAFT" && (
          <DropdownMenuItem onClick={() => dispatchMut.mutate()}>
            <Play className="mr-2 h-3.5 w-3.5 text-primary" /> Dispatch
          </DropdownMenuItem>
        )}
        {(trip.status === "DISPATCHED" || trip.status === "IN_PROGRESS") && (
          <DropdownMenuItem onClick={() => completeMut.mutate()}>
            <Check className="mr-2 h-3.5 w-3.5 text-[color:var(--success)]" /> Complete
          </DropdownMenuItem>
        )}
        {trip.status !== "COMPLETED" && trip.status !== "CANCELLED" && (
          <>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => cancelMut.mutate()} className="text-destructive">
              <X className="mr-2 h-3.5 w-3.5" /> Cancel Trip
            </DropdownMenuItem>
          </>
        )}
        {trip.status === "COMPLETED" && (
          <DropdownMenuItem disabled>Completed</DropdownMenuItem>
        )}
        {trip.status === "CANCELLED" && (
          <DropdownMenuItem disabled>Cancelled</DropdownMenuItem>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
