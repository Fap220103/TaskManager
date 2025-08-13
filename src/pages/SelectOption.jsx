import React, { useState } from "react";
import { Table, Select } from "antd";

const { Option } = Select;

const SelectOption = () => {
  // Fake data sản phẩm
  const initialData = [
    { key: 1, name: "iPhone 15", category: "Điện thoại", price: 30000000 },
    { key: 2, name: "MacBook Air", category: "Laptop", price: 25000000 },
    { key: 3, name: "Samsung S23", category: "Điện thoại", price: 20000000 },
    { key: 4, name: "Dell XPS 13", category: "Laptop", price: 22000000 },
    { key: 5, name: "iPad Pro", category: "Tablet", price: 18000000 },
  ];

  const [data, setData] = useState(initialData);
  const [categoryFilter, setCategoryFilter] = useState("");

  // Hàm lọc theo category
  const handleCategoryChange = (value) => {
    setCategoryFilter(value);
    if (value === "" || value === "all") {
      setData(initialData);
    } else {
      setData(initialData.filter((item) => item.category === value));
    }
  };

  const columns = [
    { title: "Tên sản phẩm", dataIndex: "name", key: "name" },
    { title: "Danh mục", dataIndex: "category", key: "category" },
    {
      title: "Giá",
      dataIndex: "price",
      key: "price",
      render: (price) => price.toLocaleString() + " ₫",
    },
  ];

  return (
    <div style={{ padding: 20 }}>
      <h2>Lọc sản phẩm theo danh mục</h2>

      <Select
        defaultValue="all"
        style={{ width: 200, marginBottom: 20 }}
        onChange={handleCategoryChange}
      >
        <Option value="all">Tất cả</Option>
        <Option value="Điện thoại">Điện thoại</Option>
        <Option value="Laptop">Laptop</Option>
        <Option value="Tablet">Tablet</Option>
      </Select>

      <Table columns={columns} dataSource={data} pagination={false} />
    </div>
  );
};

export default SelectOption;
