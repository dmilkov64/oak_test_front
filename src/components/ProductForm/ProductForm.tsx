import {
  Button,
  Form,
  Input,
  Modal,
  Select,
  Space,
  Switch,
  type FormInstance,
} from "antd";
import type { FC } from "react";
import type { Product } from "../../types/product";
import { addProduct } from "../../service/product";
import { MESSAGE_FIELD_REQUIARED } from "../../types/constants";
import type { Category } from "../../types/category";

const layout = {
  labelCol: { span: 8 },
  wrapperCol: { span: 16 },
};

const tailLayout = {
  wrapperCol: { offset: 8, span: 16 },
};

type Props = {
  refresh: () => Promise<void>;
  form: FormInstance;
  editModalShow: boolean;
  setEditModalShow: React.Dispatch<React.SetStateAction<boolean>>;
  category: Category[];
};

export const ProductForm: FC<Props> = ({
  refresh,
  form,
  editModalShow,
  setEditModalShow,
  category,
}) => {
  const onFinish = async (values: Product) => {
    form.resetFields();
    handleCancel();
    await addProduct(values);
    refresh();
  };

  const handleCancel = () => setEditModalShow(false);

  const options = category.map((it) => ({ label: it.name, value: it.id }));

  return (
    <Modal
      title="Продукт"
      closable={{ "aria-label": "Custom Close Button" }}
      open={editModalShow}
      onCancel={handleCancel}
      footer={[]}
    >
      <Form
        {...layout}
        form={form}
        name="add-product"
        onFinish={onFinish}
        style={{ maxWidth: 600 }}
      >
        <div style={{ display: "none" }}>
          <Form.Item name="id">
            <Input />
          </Form.Item>
        </div>

        <Form.Item
          name="name"
          label="Название"
          rules={[{ required: true, message: MESSAGE_FIELD_REQUIARED }]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          name="description"
          label="Описание"
          rules={[{ required: true, message: MESSAGE_FIELD_REQUIARED }]}
        >
          <Input />
        </Form.Item>

        <Form.Item name="price" label="Цена">
          <Input />
        </Form.Item>

        <Form.Item name="imagePath" label="Картинка">
          <Input />
        </Form.Item>

        <Form.Item label="Активно" name="isActive" >
          <Switch />
        </Form.Item>

        <Form.Item
          label="Категория"
          name="categoryId"
          rules={[{ required: true, message: MESSAGE_FIELD_REQUIARED }]}
        >
          <Select options={options} />
        </Form.Item>

        <Form.Item {...tailLayout}>
          <Space>
            <Button type="primary" htmlType="submit">
              Ok
            </Button>
            <Button type="primary" onClick={handleCancel}>
              Отмена
            </Button>
          </Space>
        </Form.Item>
      </Form>
    </Modal>
  );
};
