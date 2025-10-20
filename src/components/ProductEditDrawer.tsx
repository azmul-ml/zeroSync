import React, { useState } from "react";
import {
  Drawer,
  TextInput,
  NumberInput,
  Textarea,
  Group,
  Button,
} from "@mantine/core";
import { useForm } from "@mantine/form";
import { zero } from "../zero";

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  sale_person_id: number;
  users?: {
    id: number;
    name: string;
    phone: string;
  };
}

interface EditProductForm {
  name: string;
  description: string;
  price: number;
}

interface ProductEditDrawerProps {
  opened: boolean;
  onClose: () => void;
  product: Product | null;
  onUpdate: () => void;
}

function ProductEditDrawer({ opened, onClose, product, onUpdate }: ProductEditDrawerProps) {
  const [updating, setUpdating] = useState(false);

  const form = useForm({
    initialValues: {
      name: product?.name || "",
      description: product?.description || "",
      price: product?.price || 0,
    },
    validate: {
      name: (value: string) =>
        value.length < 2 ? "Name must be at least 2 characters" : null,
      price: (value: number) =>
        value <= 0 ? "Price must be greater than 0" : null,
    },
  });

  // Update form values when product changes
  React.useEffect(() => {
    if (product) {
      form.setValues({
        name: product.name,
        description: product.description,
        price: product.price,
      });
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [product]);

  const handleUpdateProduct = async (values: EditProductForm) => {
    if (!product) return;

    try {
      setUpdating(true);
      await zero.mutate.products.update({
        id: product.id,
        name: values.name,
        description: values.description,
        price: values.price,
      });

      onClose();
      form.reset();
      onUpdate(); // Trigger parent refresh
    } catch (err) {
      console.error("Failed to update product:", err);
    } finally {
      setUpdating(false);
    }
  };

  const handleClose = () => {
    onClose();
    form.reset();
  };

  return (
    <Drawer
      opened={opened}
      onClose={handleClose}
      title={`Edit Product: ${product?.name}`}
      position="right"
      size="lg"
      zIndex={1000}
      overlayProps={{
        backgroundOpacity: 0.5,
        blur: 0,
      }}
    >
      <form onSubmit={form.onSubmit(handleUpdateProduct)}>
        <TextInput
          label="Product Name"
          placeholder="Enter product name"
          {...form.getInputProps("name")}
          required
        />

        <Textarea
          label="Description"
          placeholder="Enter product description"
          {...form.getInputProps("description")}
          mt="md"
          rows={3}
        />

        <NumberInput
          label="Price"
          placeholder="Enter price"
          {...form.getInputProps("price")}
          mt="md"
          min={0}
          required
        />

        <Group justify="flex-end" mt="xl">
          <Button variant="light" onClick={handleClose}>
            Cancel
          </Button>
          <Button type="submit" loading={updating}>
            Update Product
          </Button>
        </Group>
      </form>
    </Drawer>
  );
}

export default ProductEditDrawer;
