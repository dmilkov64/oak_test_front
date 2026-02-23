import { Button, Form, Input, Modal, Space, type FormInstance } from "antd";
import { addCategory } from "../../service/category";
import type { Category } from "../../types/category";
import type { FC } from "react";
import { MESSAGE_FIELD_REQUIARED } from "../../types/constants";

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
};

export const CategoryForm: FC<Props> = ({
  refresh,
  form,
  editModalShow,
  setEditModalShow,
}) => {
  const onFinish = async (values: Category) => {
    form.resetFields();
    handleCancel();
    await addCategory(values);
    refresh();
  };

  const handleCancel = () => setEditModalShow(false);

  return (
    <Modal
      title="Категория"
      closable={{ "aria-label": "Custom Close Button" }}
      open={editModalShow}
      onCancel={handleCancel}
      footer={[]}
    >
      <Form
        {...layout}
        form={form}
        name="add-category"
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
          rules={[
            { required: true, message: MESSAGE_FIELD_REQUIARED },
          ]}
        >
          <Input />
        </Form.Item>
        <Form.Item
          name="description"
          label="Описание"
          rules={[
            { required: true, message: MESSAGE_FIELD_REQUIARED },
          ]}
        >
          <Input />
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
