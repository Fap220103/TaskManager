import { Popconfirm, Modal, Button, Input, Table } from 'antd'
import { useEffect, useState } from 'react';
import ProductModal from './ProductModal';
import { showDeleteConfirm } from './showDeleteConfirm';
const { Search } = Input;
const Practice1 = () => {
    const [value, setValue] = useState('');
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);
    // const [editingProduct, setEditingProduct] = useState(null);
    // const [addProduct, setAddProduct] = useState(null);
    const [productModal, setProductModal] = useState(null);
    const [originalData, setOriginalData] = useState([]);
    const [isEdit, setIsEdit] = useState(false);


    const [deleteConfirmVisible, setDeleteConfirmVisible] = useState(false);
    const [deleteId, setDeleteId] = useState(null);
    const onDelete = (id) => {
        console.log('onDelete called with id:', id);
        // setData((prevData) => prevData.filter(item => item.id !== id));
        // console.log("Deleted item with id:", id);

        setDeleteId(id);
        setDeleteConfirmVisible(true);
    };
    const handleDeleteCancel = () => {
        setDeleteConfirmVisible(false);
        setDeleteId(null);
    };
    const handleDeleteOk = () => {
        setData((prev) => prev.filter(item => item.id !== deleteId));
        setDeleteConfirmVisible(false);
        setDeleteId(null);
        console.log('Deleted id:', deleteId);
    };

    const onEdit = (record) => {
        setProductModal(record);
        setIsEdit(true);
        setIsModalOpen(true);
    }
    const onAdd = () => {
        setIsModalOpen(true);
        setIsEdit(false);
    }
    const handleSave = (product) => {
        setData(prevData =>
            prevData.map(item =>
                item.key === product.id ? product : item
            )
        );
        setIsModalOpen(false);
        setProductModal(null);
    };
    const handleAdd = (product) => {
        setData(prevData => [...prevData, { id: Date.now(), ...product }]);
        setIsModalOpen(false);
        setProductModal(null);
    };
    const handleCancel = () => {
        setIsModalOpen(false);
        // setEditingProduct(null); 
        setProductModal(null);
    };
    // const handleAdd = (newProduct) => {

    //     setIsModalOpen(false);
    //     setAddProduct(null);
    // };


    const onSearch = (keyword) => {
        console.log('Tìm kiếm:', keyword);
        if (keyword != '') {
            setData(prevData => prevData.filter(item => item.title.toLowerCase().includes(keyword.toLowerCase())))
        } else {
            setData(originalData);
        }

    };

    const columns = [
        {
            title: 'STT',
            dataIndex: 'id',
            key: 'id',
        },
        {
            title: 'tên sản phẩm',
            dataIndex: 'title',
            key: 'title',
        },
        {
            title: 'giá cả',
            dataIndex: 'price',
            key: 'price',
            sorter: (a, b) => a.price - b.price,
        },
        {
            title: 'mô tả',
            dataIndex: 'description',
            key: 'description',
        },
        {
            title: 'danh mục',
            dataIndex: 'category',
            key: 'category',
        },
        {
            title: 'hình ảnh',
            dataIndex: 'image',
            key: 'image',
            render: (image) => <img src={image} alt="product" style={{ width: 50, height: 50 }} />
        },
        {
            title: 'đánh giá',
            dataIndex: 'rating',
            key: 'rating',
            render: (rate) => `${rate} ⭐`
        },
        {
            title: 'Thao tác',
            dataIndex: 'action',
            key: 'action',
            render: (_, record) => (<div>
                <Button color='danger' variant="filled" onClick={() => onDelete(record.id)}>Xóa</Button>
                <Button color='primary' variant="filled" onClick={() => onEdit(record)}>Edit</Button>
            </div>
            ),
        }
    ];

    useEffect(() => {
        setLoading(true);
        fetch("https://fakestoreapi.com/products")
            .then(res => res.json())
            .then(data => {
                const mappedData = data.map(product => ({
                    key: product.id,
                    id: product.id,
                    title: product.title,
                    price: product.price,
                    description: product.description,
                    category: product.category,
                    image: product.image,
                    rating: product.rating.rate,
                    count: product.rating.count
                }));
                setData(mappedData);
                setOriginalData(mappedData);
            })
            .finally(() => setLoading(false));
    }, []);
    return (
        <div style={{ width: '' }}>
            <div><Button type='default' color='default' variant="filled" onClick={() => onAdd()}>Add</Button></div>
            <Search
                placeholder="Nhập tên sản phẩm..."
                allowClear
                enterButton="Tìm kiếm"
                size="middle"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                onSearch={onSearch}
            ></Search>
            <Table columns={columns} dataSource={data} pagination={{ pageSize: 5 }} rowKey="id">

            </Table>
            <Modal
                title="Xác nhận xóa"
                visible={deleteConfirmVisible}
                onOk={handleDeleteOk}
                onCancel={handleDeleteCancel}
                okText="Xóa"
                okType="danger"
                cancelText="Hủy"
                centered
                maskClosable={false}
            >
                <div style={{ fontSize: 16 }}>
                    Bạn có chắc muốn <b>xóa công việc này</b>? <br />
                    Hành động này không thể hoàn tác.
                </div>
            </Modal>
            <ProductModal
                open={isModalOpen}
                onCancel={handleCancel}
                handleSave={handleSave}
                handleAdd={handleAdd}
                product={productModal}
                isEdit={isEdit}
            />
            {/* <EditProductModal
                open={isModalOpen}
                onCancel={handleCancel}
                onSave={handleSave}
                product={editingProduct}
            /> */}
            {/* <AddProductModal
                open={isModalOpen}
                onCancel={handleCancel}
                onAdd={handleAdd}
            /> */}
        </div>
    )
}

export default Practice1
