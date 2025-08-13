import { Modal, Form, Input, InputNumber } from "antd";
import { useEffect } from "react";

const ProductModal = ({ open, onCancel, handleSave, handleAdd, product, isEdit }) => {
  const [form] = Form.useForm();

  useEffect(() => {
    if (product && isEdit) {
      form.setFieldsValue(product);
    } else {
      form.resetFields();
    }

  }, [product, form]);
  const handleOk = () => {
    form.validateFields().then(values => {
        if(isEdit){
            values = {...values,id: product.id};
            console.log('edit product: ', values);
            handleSave(values);
        }
        else{
            console.log('add product: ', values);
            handleAdd(values);
        }
      
      form.resetFields();
    });
  };

  return (
    <Modal
      title="Chỉnh sửa sản phẩm"
      open={open}
      onOk={handleOk}
      onCancel={onCancel}
      okText="Lưu"
      cancelText="Hủy"
    >
      <Form form={form} layout="vertical">
        <Form.Item
          label="Tên sản phẩm"
          name="title"
          rules={[{ required: true, message: 'Nhập tên sản phẩm' }]}
        >
          <Input />
        </Form.Item>
        <Form.Item
          label="Giá"
          name="price"
          rules={[{ required: true, message: 'Nhập giá' }]}
        >
          <InputNumber style={{ width: "100%" }} />
        </Form.Item>
        <Form.Item
          label="Mô tả"
          name="description"
        >
          <Input.TextArea rows={3} />
        </Form.Item>
        <Form.Item
          label="Danh mục"
          name="category"
        >
          <Input />
        </Form.Item>
        <Form.Item
          label="Hình ảnh (URL)"
          name="image"
        >
          <Input />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default ProductModal;
