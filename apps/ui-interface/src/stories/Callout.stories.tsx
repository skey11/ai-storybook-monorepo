import type { Meta, StoryObj } from "@storybook/react";
import { Callout } from "@sws/ui";

const meta: Meta = {
  title: "Components/Callout",
  tags: ["autodocs"]
};

export default meta;

type Story = StoryObj;

export const Default: Story = {
  render: () => (
    <div className="p-6">
      <Callout.Root color="blue" variant="surface">
        <Callout.Icon>ℹ️</Callout.Icon>
        <Callout.Text>系统已更新到最新版本。</Callout.Text>
      </Callout.Root>
    </div>
  )
};
