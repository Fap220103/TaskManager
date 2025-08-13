import { Modal, Form, Input, InputNumber, Button, Image } from "antd";
import { useEffect, useRef } from "react";

const EditProductModal = ({ open, onCancel, onSave, product }) => {
  const [form] = Form.useForm();
  const fileInputRef = useRef(null);

  // Khi product thay đổi thì set dữ liệu vào form
  useEffect(() => {
    if (product) {
      form.setFieldsValue(product);
    } else {
      form.resetFields();
    }

  }, [product, form]);
  // const imageUrl = Form.useWatch("image", form) || product?.image || "";
  const imageUrl = "";
  useEffect(() => {
    console.log("imageUrl changed:", imageUrl);
  }, [imageUrl]);

  const handleChooseImageClick = () => {
    fileInputRef.current?.click();
  };
  const handleFileChange = e => {
    const file = e.target.files?.[0];
    console.log('file', file);
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        // Set giá trị image thành base64 để preview
        form.setFieldsValue({ image: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };
  const handleOk = () => {
    console.log(form.getFieldValue());
    form.validateFields().then(values => {
      onSave({ ...product, ...values });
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
      <Form form={form}
        layout="vertical"

      >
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
        {/* {imageUrl && (
          <div style={{ marginBottom: 16, textAlign: 'center' }}>
            <img
              src={imageUrl}
              alt="Preview"
              style={{ maxWidth: '100%', maxHeight: 200, objectFit: 'contain' }}
            />
          </div>
        )} */}
        {imageUrl &&
          <Image
            src={imageUrl}
            alt={imageUrl}
            height={100}
            width={100}
            className="h-[30px] w-[30px] rounded-secondary border border-green-500/50 object-cover"
          />}
        <Button onClick={handleChooseImageClick}>Chọn ảnh mới</Button>
        {/* input file ẩn để chọn ảnh */}
        <input
          type="file"
          accept="image/*"
          style={{ display: "none" }}
          ref={fileInputRef}
          onChange={handleFileChange}
        />
      </Form>
    </Modal>
  );
};

export default EditProductModal;
