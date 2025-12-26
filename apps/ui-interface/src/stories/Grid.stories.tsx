import type { Meta, StoryObj } from "@storybook/react";
import { Box, Grid, Text } from "@sws/ui";

const meta: Meta = {
  title: "Components/Grid",
  tags: ["autodocs"]
};

export default meta;

type Story = StoryObj;

export const Default: Story = {
  render: () => (
    <Box className="p-6">
      <Text weight="bold" mb="3">
        仪表盘卡片
      </Text>
      <Grid columns="3" gap="3">
        <Box className="rounded-lg border border-neutral-200 p-4">
          <Text size="2" color="gray">
            活跃用户
          </Text>
          <Text weight="bold" size="4">
            1,284
          </Text>
        </Box>
        <Box className="rounded-lg border border-neutral-200 p-4">
          <Text size="2" color="gray">
            新增订单
          </Text>
          <Text weight="bold" size="4">
            320
          </Text>
        </Box>
        <Box className="rounded-lg border border-neutral-200 p-4">
          <Text size="2" color="gray">
            转化率
          </Text>
          <Text weight="bold" size="4">
            12.4%
          </Text>
        </Box>
      </Grid>
    </Box>
  )
};
