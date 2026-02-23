import { Button, Space, type FormInstance } from "antd";
import type { FC } from "react";
import type { Category } from "../../types/category";
import { deleteProduct } from "../../service/product";

type Props = {
  dataSource: Category[];
  refresh: () => Promise<void>;
  form: FormInstance;
  setEditModalShow: React.Dispatch<React.SetStateAction<boolean>>;
  selectedId: number[];
  setSelectedId: React.Dispatch<React.SetStateAction<number[]>>;
};

export const ProductOperations: FC<Props> = ({ refresh, form, setEditModalShow, selectedId, setSelectedId, dataSource }) => {
  const onDelete = async () => {
    await deleteProduct(selectedId[0]);
    setSelectedId([]);
    refresh();
  };

  const onEdit = () => {
    const row = dataSource.find((it) => it.id === selectedId[0]);
    if (!row) return;
    form.setFieldsValue(row);
    setEditModalShow(true);
  };

  const onCreate = () => {
    form.setFieldsValue({ id: undefined, name: "", description: "", price: undefined, imagePath: '', category: undefined, createdAt: undefined, isActive: undefined });
    setEditModalShow(true);
  };

  return (
    <>
      <Space>
        <Button type="default" onClick={onCreate}>
          Создать
        </Button>
        <Button
          type="default"
          disabled={selectedId.length === 0}
          onClick={onDelete}
        >
          Удалить
        </Button>
        <Button
          type="default"
          disabled={selectedId.length === 0}
          onClick={onEdit}
        >
          Редактировать
        </Button>
      </Space>
    </>
  );
};