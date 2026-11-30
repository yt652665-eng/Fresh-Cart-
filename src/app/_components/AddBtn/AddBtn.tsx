"use client";

import { addToCart } from "@/src/API/actions/cartActions/addToCart";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ShoppingCartPlus } from "lucide-react";
import { toast } from "react-toastify";

type AddBtnProps = {
    cls: string;
    child: React.ReactNode;
    productId: string;
    quantity?: number;
};

export default function AddBtn({
    cls,
    child,
    productId,
    quantity = 1,
}: AddBtnProps) {
    const queryClient = useQueryClient();

    const { mutate, isPending } = useMutation({
        mutationFn: addToCart,

        onSuccess: async (data) => {
            if (data?.error) {
                toast.error(data.error);
                return;
            }

            toast.success(
                data?.message || "Product added to cart successfully"
            );

            await queryClient.invalidateQueries({
                queryKey: ["getcart"],
            });
        },

        onError: () => {
            toast.error("Something went wrong!");
        },
    });

    function handleAddToCart() {
        mutate({
            productId,
            count: quantity,
        });
    }

    return (
        <button
            type="button"
            onClick={handleAddToCart}
            className={cls}
            disabled={isPending}
        >
            {isPending ? (
                <ShoppingCartPlus className="animate-pulse" />
            ) : (
                child
            )}
        </button>
    );
}