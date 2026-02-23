import { useEffect, useState } from "react";
import { getAllCategory } from "../../service/category";
import { Form } from "antd";
import { getAllProduct, type TFilter } from "../../service/product";
import { ProductForm } from "../../components/ProductForm/ProductForm";
import { ProductOperations } from "../../components/ProductOperations/ProductOperations";
import { ProductTable } from "../../components/ProductTable/ProductTable";
import { ProductFilter } from "../../components/ProductFilter/ProductFilter";
import { Delimiter } from "../../components/Delimiter/Delimiter";

export const Product = () => {
  const [data, setData] = useState([]);
  const [category, setCategory] = useState([]);
  const [form] = Form.useForm();
  const [editModalShow, setEditModalShow] = useState(false);
  const [selectedId, setSelectedId] = useState<number[]>([]);
  const [filter, setFilter] = useState<TFilter>({})

  const refresh = async () => {
    const result = await getAllProduct(filter);
    setData(result);
  };

  const onSetFilter = async (newFilter: TFilter) => {
    setFilter(newFilter);
    const result = await getAllProduct(newFilter);
    setData(result);
  } 

  useEffect(() => {
    const init = async () => {
      const result = await getAllCategory();
      setCategory(result);
      refresh();
    };
    init();
  }, []);

  return (
    <>
      <ProductForm
        refresh={refresh}
        form={form}
        editModalShow={editModalShow}
        setEditModalShow={setEditModalShow}
        category={category}
      />
      <ProductOperations         
        dataSource={data}
        form={form}
        refresh={refresh}
        selectedId={selectedId}
        setEditModalShow={setEditModalShow}
        setSelectedId={setSelectedId}
      />
      <Delimiter />
      <ProductFilter category={category} onSetFilter={onSetFilter}/>
      <Delimiter />
      <ProductTable
        setSelectedId={setSelectedId}
        dataSource={data}
      />
    </>
  );
};
