import type { Meta, StoryObj } from "@storybook/react";
import { Box, Flex, Text, ThickCheckIcon } from "@sws/ui";

const meta: Meta = {
  title: "Components/ThickCheckIcon",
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
            <ThickCheckIcon width={size} height={size} />
            <Text size="1" color="gray">
              {size}px
            </Text>
          </Box>
        ))}
        <ThickCheckIcon width={24} height={24} style={{ color: "#16A34A" }} />
        <ThickCheckIcon width={24} height={24} style={{ color: "#F59E0B" }} />
      </Flex>
    </Box>
  )
};
