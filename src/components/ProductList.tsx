import { useState, useEffect } from "react";
import {
  Container,
  Title,
  Text,
  Group,
  Card,
  Loader,
  Pagination,
  Button,
  ActionIcon,
  TextInput,
} from "@mantine/core";
import ProductEditDrawer from "./ProductEditDrawer";
import DeleteProductModal from "./DeleteProductModal";
import { zero } from "../zero";
import { IconSquareRoundedXFilled } from "@tabler/icons-react";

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

function ProductList() {
  const [searchTerm, setSearchTerm] = useState("");
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [productToDelete, setProductToDelete] = useState<Product | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 5;
  const totalPages = Math.ceil(products.length / pageSize);

  const paginatedProducts = products.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const fetchProducts = async (search = "") => {
    try {
      setLoading(true);

      const result = await zero.query.products.related("users").run();

      let filtered = [...result]
        .map((product) => ({
          ...product,
          users: product.users || undefined,
        }));

      // Apply search filter if search term exists
      if (search.trim()) {
        const searchLower = search.toLowerCase();
        filtered = filtered.filter((product) => {
          const nameMatch = product.name?.toLowerCase().includes(searchLower);
          const descMatch = product.description?.toLowerCase().includes(searchLower);
          return nameMatch || descMatch;
        });
      }

      const sorted = filtered.sort((a, b) => b.id - a.id);

      setProducts(sorted);
      setLoading(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
      setLoading(false);
    }
  };

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setEditModalOpen(true);
  };

  const handleDelete = (product: Product) => {
    setProductToDelete(product);
    setDeleteConfirmOpen(true);
  };

  const handleCloseDrawer = () => {
    setEditModalOpen(false);
    setEditingProduct(null);
  };

  const handleCloseDeleteConfirm = () => {
    setDeleteConfirmOpen(false);
    setProductToDelete(null);
  };

  const handleConfirmDelete = async () => {
    if (!productToDelete) return;

    try {
      setDeleting(true);
      await zero.mutate.products.delete({
        id: productToDelete.id,
      });

      setDeleteConfirmOpen(false);
      setProductToDelete(null);
      // Refresh the product list
      fetchProducts(searchTerm);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete product");
    } finally {
      setDeleting(false);
    }
  };

  const handleProductUpdate = () => {
    // Refresh products after update with current search term
    fetchProducts(searchTerm);
  };

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.currentTarget.value;
    setSearchTerm(value);
    setCurrentPage(1); // Reset to first page on search
    fetchProducts(value);
  };

  useEffect(() => {
    let isMounted = true;

    fetchProducts(searchTerm);
    const interval = setInterval(() => {
      if (isMounted) {
        fetchProducts(searchTerm);
      }
    }, 1000); // Changed from 1ms to 1 second for more reasonable polling

    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, [searchTerm]);

  return (
    <Container>
      <Title order={2} mt="md" mb="md">
        Product List
      </Title>

      <TextInput
        placeholder="Search products by name or description"
        value={searchTerm}
        onChange={handleSearchChange}
        mb="md"
      />

      {loading && <Loader size="sm" />}
      {error && <Text c="red">Error: {error}</Text>}

      {!loading && !error && paginatedProducts.length === 0 && (
        <Text>No products found</Text>
      )}

      <Group gap="md" dir="column">
        {paginatedProducts.map((product) => (
          <Card key={product.id} padding="lg" radius="md" withBorder>
            <Group justify="space-between" mb="xs">
              <Title order={3}>{product.name}</Title>
              <Group gap="xs">
                <Button
                  variant="light"
                  size="sm"
                  onClick={() => handleEdit(product)}
                >
                  Edit
                </Button>
                <ActionIcon
                  variant="filled"
                  color="red"
                  onClick={() => handleDelete(product)}
                >
                  <IconSquareRoundedXFilled
                    style={{ width: "100%", height: "100%" }}
                    stroke={1.5}
                  />
                </ActionIcon>
              </Group>
            </Group>
            <Text size="sm" c="dimmed">
              {product.description}
            </Text>
            <Text mt="md" fw={500} mb="xs">
              ৳{product.price.toFixed(2)}
            </Text>
            <Text size="sm" c="dimmed">
              Sold by: {product.users?.name}
            </Text>
          </Card>
        ))}
      </Group>

      {totalPages > 1 && (
        <Group justify="center" mt="lg">
          <Pagination
            total={totalPages}
            value={currentPage}
            onChange={setCurrentPage}
          />
        </Group>
      )}

      <ProductEditDrawer
        opened={editModalOpen}
        onClose={handleCloseDrawer}
        product={editingProduct}
        onUpdate={handleProductUpdate}
      />

      <DeleteProductModal
        opened={deleteConfirmOpen}
        onClose={handleCloseDeleteConfirm}
        product={productToDelete}
        onConfirmDelete={handleConfirmDelete}
        loading={deleting}
      />
    </Container>
  );
}

export default ProductList;