import type { Meta, StoryObj } from "@storybook/react";
import { Box, Inset, Text } from "@sws/ui";

const meta: Meta<typeof Inset> = {
  title: "Components/Inset",
  component: Inset,
  tags: ["autodocs"]
};

export default meta;

type Story = StoryObj<typeof Inset>;

export const Default: Story = {
  render: () => (
    <Box className="p-6">
      <Box className="rounded-lg border border-neutral-200">
        <Inset clip="padding-box" side="all" className="bg-neutral-50 p-4">
          <Text weight="bold">Inset 区域</Text>
          <Text size="2" color="gray" className="mt-1">
            用于内容内缩与背景展示。
          </Text>
        </Inset>
      </Box>
    </Box>
  )
};
