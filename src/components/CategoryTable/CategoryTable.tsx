import { Table, type TableProps } from "antd";
import type { Category } from "../../types/category";
import type { FC } from "react";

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
];

type Props = {
  dataSource: Category[];
  setSelectedId: React.Dispatch<React.SetStateAction<number[]>>
};

export const CategoryTable: FC<Props> = ({
  dataSource, setSelectedId
}) => {

  const rowSelection: TableProps<Category>["rowSelection"] = {
    type: "radio",
    onChange: (selectedRowKeys: React.Key[]) => {
      setSelectedId(selectedRowKeys as number[]);
    },
  };

  return (
    <Table<Category>
      rowKey="id"
      dataSource={dataSource}
      columns={columns}
      rowSelection={{ ...rowSelection }}
    />
  );
};
