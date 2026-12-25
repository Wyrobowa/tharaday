import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';

import { Box } from '../../components/Box/Box.tsx';
import { BreadcrumbItem, Breadcrumbs } from '../../components/Breadcrumbs/Breadcrumbs.tsx';
import { Button } from '../../components/Button/Button.tsx';
import { Card, CardContent, CardFooter, CardHeader } from '../../components/Card/Card.tsx';
import { Header } from '../../components/Header/Header.tsx';
import { Input } from '../../components/Input/Input.tsx';
import { Notification } from '../../components/Notification/Notification.tsx';
import { Text } from '../../components/Text/Text.tsx';
import { Textarea } from '../../components/Textarea/Textarea.tsx';
import { SettingsLayout } from './SettingsLayout.tsx';

const meta = {
  title: 'Layouts/Settings',
  component: SettingsLayout,
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta<typeof SettingsLayout>;

export default meta;
type Story = StoryObj<typeof meta>;

const logo = (
  <svg width="32" height="32" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
    <g fill="none" fillRule="evenodd">
      <path
        d="M10 0h12a10 10 0 0110 10v12a10 10 0 01-10 10H10A10 10 0 010 22V10A10 10 0 0110 0z"
        fill="#3b82f6"
      />
      <path d="M16 8l8 12H8l8-12z" fill="#FFF" />
    </g>
  </svg>
);

export const ProfileSettings: Story = {
  args: {
    header: (
      <Header logo={logo} title="DS Creator" user={{ name: 'Design Creator' }} onLogout={fn()} />
    ),
    breadcrumbs: (
      <Breadcrumbs>
        <BreadcrumbItem href="#">Home</BreadcrumbItem>
        <BreadcrumbItem href="#">Settings</BreadcrumbItem>
        <BreadcrumbItem isCurrent>Profile</BreadcrumbItem>
      </Breadcrumbs>
    ),
    sidebar: (
      <Box display="flex" flexDirection="column" gap={1} width="200px">
        <Button variant="solid" intent="info" className="justify-start">
          Profile
        </Button>
        <Button variant="subtle" className="justify-start">
          Account
        </Button>
        <Button variant="subtle" className="justify-start">
          Security
        </Button>
        <Button variant="subtle" className="justify-start">
          Notifications
        </Button>
        <Button variant="subtle" className="justify-start">
          Integrations
        </Button>
      </Box>
    ),
    children: (
      <Box display="flex" flexDirection="column" gap={6}>
        <Notification intent="info" title="Public Profile">
          Your profile information will be visible to other members of your organization.
        </Notification>

        <Card bordered>
          <CardHeader
            titleAs="h2"
            title="General Information"
            subtitle="Update your personal details and how others see you."
          />
          <CardContent>
            <Box display="flex" flexDirection="column" gap={4}>
              <Box display="grid" gridTemplateColumns="1fr 1fr" gap={4}>
                <Input label="First Name" defaultValue="Design" />
                <Input label="Last Name" defaultValue="Creator" />
              </Box>
              <Input label="Email Address" defaultValue="creator@designsystem.com" disabled />
              <Textarea label="Bio" placeholder="Tell us a bit about yourself..." rows={4} />
            </Box>
          </CardContent>
          <CardFooter className="justify-end gap-2">
            <Button variant="outline">Cancel</Button>
            <Button variant="solid" intent="info">
              Save Changes
            </Button>
          </CardFooter>
        </Card>

        <Card bordered borderColor="danger">
          <CardHeader
            titleAs="h2"
            title="Danger Zone"
            subtitle="Irreversible actions for your account."
          />
          <CardContent>
            <Text color="subtle" className="mb-4">
              Once you delete your account, there is no going back. Please be certain.
            </Text>
            <Button variant="outline" intent="danger">
              Delete Account
            </Button>
          </CardContent>
        </Card>
      </Box>
    ),
  },
};
