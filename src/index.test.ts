import * as publicApi from './index.ts';

/**
 * Smoke test for the public barrel export.
 * All tests import from their component file directly, so index.ts would
 * never be exercised — a wrong path or missing export would ship silently.
 * This file validates every named runtime export is defined.
 */

const expectedComponents = [
  // Components
  'Accordion',
  'Avatar',
  'Badge',
  'Box',
  'Breadcrumbs',
  'BreadcrumbItem',
  'Button',
  'Card',
  'CardContent',
  'CardFooter',
  'CardHeader',
  'Checkbox',
  'DatePicker',
  'Divider',
  'Drawer',
  'Dropdown',
  'EmptyState',
  'Header',
  'Input',
  'List',
  'ListItem',
  'Loader',
  'Modal',
  'NavBar',
  'Notification',
  'Pagination',
  'Popover',
  'ProgressBar',
  'RadioButton',
  'Select',
  'Skeleton',
  'Slider',
  'Stepper',
  'Switch',
  'Table',
  'TableBody',
  'TableCell',
  'TableFooter',
  'TableHead',
  'TableHeader',
  'TableRow',
  'Tabs',
  'Tag',
  'Text',
  'Textarea',
  'Tooltip',
  'Tree',
  'TreeItem',
  // Layouts
  'AppLayout',
  'AuthLayout',
  'DashboardLayout',
  'SettingsLayout',
] as const;

describe('public API — barrel exports', () => {
  it.each(expectedComponents)('exports %s', (name) => {
    expect(publicApi[name]).toBeDefined();
  });
});
