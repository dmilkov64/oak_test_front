import { Table, type TableProps } from "antd";
import type { FC } from "react";
import type { Product } from "../../types/product";

const columns = [
  {
    title: "ID",
    dataIndex: "id",
    key: "id",
  },
  {
    title: "Название",
    dataIndex: "name",
    key: "name",
  },
  {
    title: "Описание",
    dataIndex: "description",
    key: "description",
  },
  {
    title: "Цена",
    dataIndex: "price",
    key: "price",
  },
  {
    title: "Картинка",
    dataIndex: "imagePath",
    key: "imagePath",
  },
  {
    title: "Категория",
    dataIndex: "categoryId",
    key: "categoryId",
  },
  {
    title: "Дата создания",
    dataIndex: "createdAt",
    key: "createdAt",
  },
  {
    title: "Активна",
    dataIndex: "isActive",
    key: "isActive",
    render: (isActive: boolean) => isActive ? 'Да' : 'Нет',
  },
];

type Props = {
  dataSource: Product[];
  setSelectedId: React.Dispatch<React.SetStateAction<number[]>>;
};

export const ProductTable: FC<Props> = ({ dataSource, setSelectedId }) => {
  const rowSelection: TableProps<Product>["rowSelection"] = {
    type: "radio",
    onChange: (selectedRowKeys: React.Key[]) => {
      setSelectedId(selectedRowKeys as number[]);
    },
  };

  return (
    <Table<Product>
      rowKey="id"
      dataSource={dataSource}
      columns={columns}
      rowSelection={{ ...rowSelection }}
    />
  );
};
