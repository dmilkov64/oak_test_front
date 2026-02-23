import { useCallback, useEffect, useState } from "react";
import { getAllCategory } from "../../service/category";
import { CategoryForm } from "../../components/CategoryForm/CategoryForm";
import { CategoryTable } from "../../components/CategoryTable/CategoryTable";
import { Form } from "antd";
import { CategoryOperations } from "../../components/CategoryOperations/CategoryOperations";
import { Delimiter } from "../../components/Delimiter/Delimiter";

export const Category = () => {
  const [data, setData] = useState([]);
  const [form] = Form.useForm();
  const [editModalShow, setEditModalShow] = useState(false);
  const [selectedId, setSelectedId] = useState<number[]>([]);

  const refresh = useCallback(async () => {
    const result = await getAllCategory();
    setData(result);
  }, []);

  useEffect(() => {
    const init = async () => {
      refresh();
    };
    init();
  }, []);

  return (
    <>
      <CategoryForm
        refresh={refresh}
        form={form}
        editModalShow={editModalShow}
        setEditModalShow={setEditModalShow}
      />
      <CategoryOperations 
        dataSource={data}
        form={form}
        refresh={refresh}
        selectedId={selectedId}
        setEditModalShow={setEditModalShow}
        setSelectedId={setSelectedId}
      />
      <Delimiter />
      <CategoryTable
        setSelectedId={setSelectedId}
        dataSource={data}
      />
    </>
  );
};
