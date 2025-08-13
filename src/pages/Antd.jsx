import { Form, Button, Modal, Select, TreeSelect, Cascader } from 'antd';
import { useState } from 'react';
import { Switch } from "antd";
const Antd = () => {
  const [isOpen, setIsOpen] = useState(false);
  const onFinish = (values) => {
    console.log('Form values:', values);
  }
  const handleOk = () =>{
    setIsOpen(false);
    console.log('success modal');
  }
  const handleCancel = () => {
    setIsOpen(false);
    console.log('fail modal');
  }
  return (
    <div>
      <Button type="primary" onClick={() => setIsOpen(true)}>Open Modal</Button>
      <Modal
        title="Thông báo"
        open={isOpen}
        onOk={handleOk}
        onCancel={handleCancel}
      >
        <p>Chào mừng bạn đến với Ant Design</p>
      </Modal>
      <Form layout="vertical" onFinish={onFinish}>
        <Form.Item label="Chọn màu" name="color">
          <Select
            placeholder="Chọn màu"
            options={[
              { value: "red", label: "Đỏ" },
              { value: "blue", label: "Xanh" }
            ]}
          />
        </Form.Item>

        <Form.Item label="Chọn danh mục" name="category">
          <TreeSelect
            treeData={[
              {
                title: "Điện tử",
                value: "electronics",
                children: [{ title: "Điện thoại", value: "phone" }]
              }
            ]}
            placeholder="Chọn danh mục"
          />
        </Form.Item>

        <Form.Item label="Chọn địa điểm" name="location">
          <Cascader
            options={[
              {
                value: "hanoi",
                label: "Hà Nội",
                children: [{ value: "ba-dinh", label: "Ba Đình" }]
              }
            ]}
            placeholder="Chọn địa điểm"
          />
        </Form.Item>
        
        <Form.Item label="Kích hoạt" name="active" valuePropName="checked">
          <Switch />
        </Form.Item>

      </Form>
    </div>
  )
}

export default Antd
