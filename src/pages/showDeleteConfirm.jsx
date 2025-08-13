import React from 'react';
import { Modal } from 'antd';
import { ExclamationCircleOutlined } from '@ant-design/icons';

export function showDeleteConfirm(onConfirmDelete) {
  Modal.confirm({
    title: 'Xác nhận xóa',
    icon: <ExclamationCircleOutlined style={{ color: 'red', fontSize: 28 }} />,
    content: (
      <div style={{ fontSize: 16 }}>
        Bạn có chắc muốn <b>xóa công việc này</b>? <br />
        Hành động này không thể hoàn tác.
      </div>
    ),
    okText: 'Xóa',
    okType: 'danger',
    cancelText: 'Hủy',
    centered: true, // Đưa modal ra giữa màn hình
    maskClosable: false, // Không cho click ra ngoài modal để đóng
    onOk() {
      onConfirmDelete();
    },
    onCancel() {
      // Có thể để trống hoặc thêm hành động khi hủy
    },
  });
}
