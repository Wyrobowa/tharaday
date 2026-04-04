import type { Meta, StoryObj } from '@storybook/react-vite';

import { Tree } from './Tree';

const meta = {
  title: 'Components/Tree',
  component: Tree,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Renders any JavaScript value — object, array, or primitive — as an expandable tree. Useful for debugging, JSON inspection, or displaying structured data. Nested objects and arrays are collapsible; primitives and \`null\` are displayed inline.

**Usage**
Pass any serialisable value to \`data\`. Control the initial expand state with \`defaultExpanded\` (default: \`true\`). Custom expand/collapse icons can be provided via \`expandIcon\` and \`collapseIcon\`.

**Limitations**
This component is a data visualiser, not a navigation tree. It does not implement the [ARIA Tree pattern](https://www.w3.org/WAI/ARIA/apg/patterns/treeview/) — there is no keyboard navigation between nodes. For navigable trees (e.g. file explorers, side nav), a fully accessible tree widget should be used instead.
        `,
      },
    },
  },
} satisfies Meta<typeof Tree>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Simple: Story = {
  args: {
    data: {
      name: 'John Doe',
      age: 30,
      city: 'New York',
    },
  },
};

export const Nested: Story = {
  args: {
    data: {
      user: {
        id: 1,
        profile: {
          firstName: 'Jane',
          lastName: 'Smith',
          hobbies: ['reading', 'coding', 'hiking'],
        },
      },
      status: 'active',
      lastLogin: null,
    },
  },
};

export const ArrayOnly: Story = {
  args: {
    data: [
      { id: 1, text: 'Item 1' },
      { id: 2, text: 'Item 2', children: [1, 2, 3] },
    ],
  },
};

export const Primitive: Story = {
  args: {
    data: 'Hello World',
  },
};

export const NullValue: Story = {
  args: {
    data: null,
  },
};

export const Collapsed: Story = {
  args: {
    data: {
      nested: {
        deeply: {
          data: 'hidden',
        },
      },
      array: [1, 2, 3],
    },
    defaultExpanded: false,
  },
};

export const ExpandedByDefault: Story = {
  args: {
    data: {
      nested: {
        deeply: {
          data: 'visible',
        },
      },
    },
    defaultExpanded: true,
  },
};

export const CustomIcons: Story = {
  args: {
    data: {
      folder1: {
        file1: 'content',
      },
      folder2: {
        file2: 'content',
      },
    },
    expandIcon: '+',
    collapseIcon: '-',
  },
};

export const EmptyStructures: Story = {
  args: {
    data: {
      emptyObj: {},
      emptyArray: [],
      nullValue: null,
      undefinedValue: undefined,
      notEmpty: [1],
    },
  },
};
