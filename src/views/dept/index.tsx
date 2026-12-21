import { Button, Table, Space, Form, Input, Modal } from 'antd';
import { useRef } from 'react';
import type { TableColumnsType } from 'antd';
import api from '../../api';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { IDept } from '../../types/api';
import { formatDateToChinese } from '../../utils';
import CreateDept from './CreateDept';
export default function Depth() {
    const deptRef = useRef<{
        openModal: (type: string, data?: IDept | { parentId: string }) => void;
    }>(null);
    const [form] = Form.useForm();
    const queryClient = useQueryClient();

    // 部门列表（2 分钟缓存）
    const { data = [], isFetching } = useQuery({
        queryKey: ['deptList'],
        queryFn: () => api.getDeptList(form.getFieldsValue()),
    });

    // 删除部门
    const deleteMutation = useMutation({
        mutationFn: (id: string) => api.deleteDept({ _id: id }),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['deptList'] });
        },
    });

    const columns: TableColumnsType<IDept> = [
        {
            title: '部门名称',
            dataIndex: 'deptName',
            key: 'deptName',
            width: '200',
        },
        {
            title: '负责人',
            dataIndex: 'userName',
            key: 'userName',
            width: '150',
        },
        {
            title: '创建时间',
            dataIndex: 'createTime',
            key: 'createTime',
            render: (text) => {
                return formatDateToChinese(text);
            },
        },
        {
            title: '更新时间',
            dataIndex: 'updateTime',
            key: 'updateTime',
            render: (text) => {
                return formatDateToChinese(text);
            },
        },
        {
            title: '操作',
            key: 'action',
            width: '200',
            render: (_, record) => {
                return (
                    <Space>
                        <Button
                            type="primary"
                            onClick={() => {
                                handleSubCreate(record._id);
                            }}
                        >
                            新增
                        </Button>
                        <Button
                            type="primary"
                            onClick={() => {
                                handleEdit(record);
                            }}
                        >
                            编辑
                        </Button>
                        <Button
                            danger
                            onClick={() => {
                                handleDel(record._id);
                            }}
                        >
                            删除
                        </Button>
                    </Space>
                );
            },
        },
    ];
    const handleSubCreate = (id: string) => {
        console.log(id);
        deptRef.current?.openModal('create', { parentId: id });
    };
    const handleEdit = (record: IDept) => {
        console.log(record);
        deptRef.current?.openModal('edit', record);
    };
    const handleDel = (id: string) => {
        Modal.confirm({
            title: '删除部门',
            content: '确定删除该部门吗？',
            okText: '确定',
            cancelText: '取消',
            onOk: () => {
                handleDelOk(id);
            },
        });
    };
    const handleDelOk = (id: string) => {
        deleteMutation.mutate(id);
    };
    const handleReset = () => {
        form.resetFields();
        queryClient.invalidateQueries({ queryKey: ['deptList'] });
    };
    const handleSearch = () => {
        queryClient.invalidateQueries({ queryKey: ['deptList'] });
    };
    const handleCreate = () => {
        console.log('新增');
        deptRef.current?.openModal('create');
    };
    return (
        <div className="space-y-5">
            <Form className="bg-[var(--dark-bg-color)] p-5! rounded-[5px] text-black" layout="inline" form={form}>
                <Form.Item name="deptName" label="部门名称">
                    <Input placeholder="请输入部门名称" />
                </Form.Item>
                <Form.Item>
                    <Button type="primary" className="mr-2.5" onClick={handleSearch}>
                        查询
                    </Button>
                    <Button type="primary" htmlType="submit" onClick={handleReset}>
                        重置
                    </Button>
                </Form.Item>
            </Form>
            <div className="bg-[var(--dark-bg-color)] rounded-[5px] text-black">
                <div className="flex justify-between items-center rounded-t-[5px] text-[var(--dark-color)] p-[15px]">
                    <div>部门列表</div>
                    <div className="space-x-[15px]">
                        <Button onClick={handleCreate}>新增</Button>
                    </div>
                </div>
                <Table rowKey="_id" columns={columns} dataSource={data} loading={isFetching} />
            </div>
            <CreateDept mref={deptRef} update={handleSearch} />
        </div>
    );
}
