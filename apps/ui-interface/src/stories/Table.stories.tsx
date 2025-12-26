import type { Meta, StoryObj } from "@storybook/react";
import { Table } from "@sws/ui";

const meta: Meta = {
  title: "Components/Table",
  tags: ["autodocs"]
};

export default meta;

type Story = StoryObj;

export const Default: Story = {
  render: () => (
    <div className="p-6">
      <Table.Root>
        <Table.Header>
          <Table.Row>
            <Table.ColumnHeaderCell>姓名</Table.ColumnHeaderCell>
            <Table.ColumnHeaderCell>角色</Table.ColumnHeaderCell>
            <Table.ColumnHeaderCell>状态</Table.ColumnHeaderCell>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          <Table.Row>
            <Table.Cell>王晨</Table.Cell>
            <Table.Cell>设计师</Table.Cell>
            <Table.Cell>活跃</Table.Cell>
          </Table.Row>
          <Table.Row>
            <Table.Cell>李安</Table.Cell>
            <Table.Cell>前端工程师</Table.Cell>
            <Table.Cell>离线</Table.Cell>
          </Table.Row>
          <Table.Row>
            <Table.Cell>周敏</Table.Cell>
            <Table.Cell>产品经理</Table.Cell>
            <Table.Cell>活跃</Table.Cell>
          </Table.Row>
        </Table.Body>
      </Table.Root>
    </div>
  )
};
