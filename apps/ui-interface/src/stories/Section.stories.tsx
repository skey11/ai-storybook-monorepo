import type { Meta, StoryObj } from "@storybook/react";
import { Section, Text } from "@sws/ui";

const meta: Meta<typeof Section> = {
  title: "Components/Section",
  component: Section,
  tags: ["autodocs"]
};

export default meta;

type Story = StoryObj<typeof Section>;

export const Default: Story = {
  render: () => (
    <Section size="2" className="bg-neutral-50">
      <Text weight="bold">Section 区块</Text>
      <Text size="2" color="gray" className="mt-2">
        可用于内容分区或页面分段。
      </Text>
    </Section>
  )
};
