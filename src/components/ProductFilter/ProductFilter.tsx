import { Button, Form, Input, Select, Space } from "antd";
import type { FC } from "react";
import type { Category } from "../../types/category";
import type { TFilter } from "../../service/product";

type Props = {
  category: Category[];
  onSetFilter: (filter: TFilter) => void;
};

export const ProductFilter: FC<Props> = ({category, onSetFilter}) => {
  const [form] = Form.useForm();

  const clearFilter = () => {
    form.resetFields();
    onSetFilter({});
  }
  const options = category.map((it) => ({ label: it.name, value: it.id }));
  const onFinish = async (values: TFilter) => {
    onSetFilter(values);
  };

  return (
    <Form form={form} onFinish={onFinish}>
      <Form.Item name="name" label="Название">
        <Input />
      </Form.Item>
      <Form.Item label="Категория" name="categoryId">
        <Select options={options} />
      </Form.Item>
      <Form.Item label="Цена" style={{ marginBottom: 0 }}>
      <Form.Item
        name="minPrice"
        style={{ display: 'inline-block', width: '100px' }}
      >
        <Input type={"number"} />
      </Form.Item>
      <Form.Item
        name="maxPrice"
        style={{ display: 'inline-block', width: '100px', margin: '0 8px' }}
      >
        <Input type={"number"} />
      </Form.Item>
    </Form.Item>
      <Space>
        <Button type="primary" htmlType="submit">
          Искать
        </Button>
        <Button type="primary" onClick={clearFilter}>
          Очистить
        </Button>
      </Space>
    </Form>
  );
};
