import React, { useEffect, useState, useContext } from 'react';
import { Typography, Table, Tag } from 'antd';
import { AuthContext } from '../../context/AuthContext';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const { Title } = Typography;

const ServiceHistory = () => {
    const { api } = useContext(AuthContext);
    const [history, setHistory] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchHistory = async () => {
            try {
                const { data } = await api.get('/bookings/mybookings');
                setHistory(data);
            } catch (e) {
                console.error(e);
            }
        };
        fetchHistory();
    }, [api]);

    const getStatusColor = (status) => {
        switch(status) {
            case 'Pending': return 'default';
            case 'Mechanic Assigned': return 'processing';
            case 'On the Way': return 'warning';
            case 'Reached Location': return 'warning';
            case 'Service in Progress': return 'processing';
            case 'Completed': return 'success';
            case 'Cancelled': return 'error';
            default: return 'default';
        }
    };

    const columns = [
        {
            title: 'Service',
            dataIndex: ['serviceId', 'name'],
            key: 'service',
            render: text => <span style={{ color: '#fff' }}>{text}</span>
        },
        {
            title: 'Date',
            dataIndex: 'createdAt',
            key: 'date',
            render: date => <span style={{ color: '#94a3b8' }}>{new Date(date).toLocaleDateString()}</span>
        },
        {
            title: 'Total Amount',
            dataIndex: 'totalPrice',
            key: 'price',
            render: price => <span style={{ color: '#10b981', fontWeight: 600 }}>₹{price}</span>
        },
        {
            title: 'Status',
            dataIndex: 'status',
            key: 'status',
            render: status => <Tag color={getStatusColor(status)}>{status}</Tag>
        },
        {
            title: 'Action',
            key: 'action',
            render: (_, record) => <a style={{ color: '#3b82f6' }} onClick={() => navigate(record.status === 'Completed' ? `/user/checkout/${record._id}` : `/user/livetracking/${record._id}`)}>{record.status === 'Completed' ? 'View Invoice' : 'Track Order'}</a>
        }
    ];

    return (
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
            <Title level={3} style={{ color: '#fff', marginBottom: '24px' }}>Service History</Title>
            
            <div className="glass-panel" style={{ overflow: 'hidden' }}>
                <Table 
                    dataSource={history} 
                    columns={columns} 
                    rowKey="_id"
                    pagination={false}
                    className="dark-table"
                />
            </div>
            {/* Inline styles for AntD Table dark override since standard css might miss inside scoped trees */}
            <style>{`
                .dark-table .ant-table {
                    background: transparent !important;
                    color: #fff;
                }
                .dark-table .ant-table-thead > tr > th {
                    background: rgba(15, 23, 42, 0.8) !important;
                    color: #94a3b8 !important;
                    border-bottom: 1px solid rgba(255,255,255,0.08);
                }
                .dark-table .ant-table-tbody > tr > td {
                    border-bottom: 1px solid rgba(255,255,255,0.08);
                }
                .dark-table .ant-table-tbody > tr:hover > td {
                    background: rgba(59,130,246,0.1) !important;
                }
            `}</style>
        </motion.div>
    );
};

export default ServiceHistory;
