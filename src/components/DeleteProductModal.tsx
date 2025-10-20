import { Modal, Button, Text, Group } from "@mantine/core";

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

interface DeleteProductModalProps {
  opened: boolean;
  onClose: () => void;
  product: Product | null;
  onConfirmDelete: () => void;
  loading: boolean;
}

function DeleteProductModal({
  opened,
  onClose,
  product,
  onConfirmDelete,
  loading,
}: DeleteProductModalProps) {
  return (
    <Modal
      opened={opened}
      onClose={onClose}
      title="Confirm Deletion"
      size="sm"
    >
      <Text mb="md">
        Are you sure you want to delete "{product?.name}"? This action cannot be
        undone.
      </Text>
      <Group justify="flex-end">
        <Button variant="light" onClick={onClose}>
          Cancel
        </Button>
        <Button color="red" onClick={onConfirmDelete} loading={loading}>
          Delete Product
        </Button>
      </Group>
    </Modal>
  );
}

export default DeleteProductModal;
