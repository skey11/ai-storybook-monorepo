import type { Meta, StoryObj } from "@storybook/react";
import { DataList } from "@sws/ui";

const meta: Meta = {
  title: "Components/DataList",
  tags: ["autodocs"]
};

export default meta;

type Story = StoryObj;

export const Default: Story = {
  render: () => (
    <div className="p-6">
      <DataList.Root>
        <DataList.Item>
          <DataList.Label>状态</DataList.Label>
          <DataList.Value>运行中</DataList.Value>
        </DataList.Item>
        <DataList.Item>
          <DataList.Label>区域</DataList.Label>
          <DataList.Value>华东-1</DataList.Value>
        </DataList.Item>
        <DataList.Item>
          <DataList.Label>创建时间</DataList.Label>
          <DataList.Value>2024-06-12</DataList.Value>
        </DataList.Item>
      </DataList.Root>
    </div>
  )
};
