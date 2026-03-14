"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useQueryClient } from "@tanstack/react-query";
import { ProductDto, useGetApiCategories, usePostApiProducts, usePutApiProductsId } from "@/api/generated";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Loader2 } from "lucide-react";

interface ProductDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  product?: ProductDto | null;
}

type FormValues = {
  name: string;
  description: string;
  price: string;
  sku: string;
  stockQuantity: string;
  imageUrl: string;
  categoryId: string;
};

export default function ProductDialog({ open, onOpenChange, product }: ProductDialogProps) {
  const qc = useQueryClient();
  const isEdit = !!product;

  const { data: categories = [] } = useGetApiCategories();

  const createMutation = usePostApiProducts({
    mutation: {
      onSuccess: () => {
        qc.invalidateQueries({ queryKey: ["admin-products"] });
        qc.invalidateQueries({ queryKey: ["products"] });
        onOpenChange(false);
      }
    }
  });

  const updateMutation = usePutApiProductsId({
    mutation: {
      onSuccess: () => {
        qc.invalidateQueries({ queryKey: ["admin-products"] });
        qc.invalidateQueries({ queryKey: ["products"] });
        onOpenChange(false);
      }
    }
  });

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors },
  } = useForm<FormValues>();

  const selectedCategoryId = watch("categoryId");

  useEffect(() => {
    if (open) {
      if (product) {
        reset({
          name: product.name ?? "",
          description: product.description ?? "",
          price: String(product.price ?? 0),
          sku: product.sku ?? "",
          stockQuantity: String(product.stockQuantity ?? 0),
          imageUrl: product.imageUrl || "",
          categoryId: product.categoryId ?? "",
        });
      } else {
        reset({ name: "", description: "", price: "", sku: "", stockQuantity: "", imageUrl: "", categoryId: "" });
      }
    }
  }, [open, product, reset]);

  const onSubmit = (values: FormValues) => {
    const payload = {
      name: values.name,
      description: values.description,
      price: parseFloat(values.price),
      sku: values.sku,
      stockQuantity: parseInt(values.stockQuantity),
      imageUrl: values.imageUrl,
      categoryId: values.categoryId,
    };

    if (isEdit && product?.id) {
      updateMutation.mutate({ id: product.id, data: payload });
    } else {
      createMutation.mutate({ data: payload });
    }
  };

  const isPending = createMutation.isPending || updateMutation.isPending;
  const isError = createMutation.isError || updateMutation.isError;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg rounded-2xl">
        <DialogHeader>
          <DialogTitle className="font-black text-xl">
            {isEdit ? "Edit Product" : "Add New Product"}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Name */}
          <div className="space-y-1.5">
            <Label htmlFor="name">Product Name</Label>
            <Input
              id="name"
              placeholder="e.g. Wireless Headphones"
              className="rounded-xl"
              {...register("name", { required: true })}
            />
            {errors.name && <p className="text-xs text-destructive">Name is required.</p>}
          </div>

          {/* Description */}
          <div className="space-y-1.5">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              placeholder="Product description..."
              className="rounded-xl resize-none"
              rows={3}
              {...register("description", { required: true })}
            />
            {errors.description && <p className="text-xs text-destructive">Description is required.</p>}
          </div>

          {/* Price & Stock */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="price">Price ($)</Label>
              <Input
                id="price"
                type="number"
                step="0.01"
                min="0"
                placeholder="99.99"
                className="rounded-xl"
                {...register("price", { required: true, min: 0 })}
              />
              {errors.price && <p className="text-xs text-destructive">Valid price required.</p>}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="stockQuantity">Stock Quantity</Label>
              <Input
                id="stockQuantity"
                type="number"
                min="0"
                placeholder="0"
                className="rounded-xl"
                {...register("stockQuantity", { required: true, min: 0 })}
              />
              {errors.stockQuantity && <p className="text-xs text-destructive">Required.</p>}
            </div>
          </div>

          {/* SKU & Category */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="sku">SKU</Label>
              <Input
                id="sku"
                placeholder="e.g. WHP-001"
                className="rounded-xl"
                {...register("sku", { required: true })}
              />
              {errors.sku && <p className="text-xs text-destructive">SKU is required.</p>}
            </div>
            <div className="space-y-1.5">
              <Label>Category</Label>
              <Select
                value={selectedCategoryId}
                onValueChange={(val) => setValue("categoryId", val ?? "")}
              >
                <SelectTrigger className="rounded-xl">
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((cat) => (
                    <SelectItem key={cat.id ?? Math.random().toString()} value={cat.id || ""}>
                      {cat.name || "Unnamed"}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {!selectedCategoryId && <p className="text-xs text-muted-foreground">Select a category.</p>}
            </div>
          </div>

          {/* Image URL */}
          <div className="space-y-1.5">
            <Label htmlFor="imageUrl">Image URL</Label>
            <Input
              id="imageUrl"
              placeholder="https://images.unsplash.com/..."
              className="rounded-xl"
              {...register("imageUrl")}
            />
          </div>

          {/* Error from API */}
          {isError && (
            <p className="text-xs text-destructive bg-destructive/10 px-3 py-2 rounded-lg">
              An error occurred. Please check your input and try again.
            </p>
          )}

          <DialogFooter className="gap-2 pt-2">
            <Button
              type="button"
              variant="outline"
              className="rounded-xl"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isPending}
              className="rounded-xl gradient-brand text-white hover:opacity-90"
            >
              {isPending && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
              {isEdit ? "Save Changes" : "Create Product"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
