import { Button, Table } from 'antd'
import { useEffect, useState } from 'react';


const Practice1 = () => {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(false);
    const onDelete = (id) => {
        //setData((prevData) => prevData.filter(item => item.id !== id));
        console.log("Delete item with id:", id);
    }
    const onEdit = (id) => {
        //const itemToEdit = data.find(item => item.id === id);
        console.log("Edit item with id:", id);
    }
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
            render: (_, record) =>(<div>
                <Button color='danger' variant="filled" onClick={() => onDelete(record.id)}>Delete</Button>
                <Button color='primary' variant="filled" onClick={() => onEdit(record.id)}>Edit</Button>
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
                    title: product.title,
                    price: product.price,
                    description: product.description,
                    category: product.category,
                    image: product.image,
                    rating: product.rating.rate,
                    count: product.rating.count
                }));
                setData(mappedData);
            })
            .finally(() => setLoading(false));
    }, []);
    return (
        <div style={{ width: '' }}>
            <Table columns={columns} dataSource={data}  pagination={{ pageSize: 5 }}>

            </Table>
        </div>
    )
}

export default Practice1
