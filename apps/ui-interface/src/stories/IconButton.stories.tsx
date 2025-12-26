import type { Meta, StoryObj } from "@storybook/react";
import { Box, IconButton, ThickCheckIcon, ThickChevronRightIcon } from "@sws/ui";

const meta: Meta<typeof IconButton> = {
  title: "Components/IconButton",
  component: IconButton,
  tags: ["autodocs"]
};

export default meta;

type Story = StoryObj<typeof IconButton>;

export const Default: Story = {
  render: () => (
    <Box className="flex gap-3 p-6">
      <IconButton variant="solid" color="green" aria-label="确认">
        <ThickCheckIcon />
      </IconButton>
      <IconButton variant="soft" color="blue" aria-label="下一步">
        <ThickChevronRightIcon />
      </IconButton>
    </Box>
  )
};
