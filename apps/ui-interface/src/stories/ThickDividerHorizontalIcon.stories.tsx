import type { Meta, StoryObj } from "@storybook/react";
import { Box, Flex, Text, ThickDividerHorizontalIcon } from "@sws/ui";

const meta: Meta = {
  title: "Components/ThickDividerHorizontalIcon",
  tags: ["autodocs"]
};

export default meta;

type Story = StoryObj;

export const Default: Story = {
  render: () => (
    <Box className="p-6">
      <Text weight="bold" mb="3">
        尺寸与颜色
      </Text>
      <Flex gap="5" align="center" wrap="wrap">
        {[16, 20, 24, 32].map((size) => (
          <Box key={size} className="text-center">
            <ThickDividerHorizontalIcon width={size} height={size} />
            <Text size="1" color="gray">
              {size}px
            </Text>
          </Box>
        ))}
        <ThickDividerHorizontalIcon
          width={24}
          height={24}
          style={{ color: "#64748B" }}
        />
        <ThickDividerHorizontalIcon
          width={24}
          height={24}
          style={{ color: "#111827" }}
        />
      </Flex>
    </Box>
  )
};
