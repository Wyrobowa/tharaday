# Select vs Dropdown

This guide explains the differences between the `Select` and `Dropdown` components and helps you choose the right one for your use case.

## Overview

While both components allow users to choose an option from a list, they are built differently and serve different needs.

| Feature               | Select                             | Dropdown                                |
| :-------------------- | :--------------------------------- | :-------------------------------------- |
| **Implementation**    | Native HTML `<select>`             | Custom React component                  |
| **Styling**           | Browser-native (OS dependent)      | Fully custom (Design System consistent) |
| **Rich Content**      | Text only                          | Text + Descriptions                     |
| **Mobile Experience** | Native picker (High accessibility) | Custom list (Consistency over native)   |
| **Best For**          | Standard forms, mobile-first apps  | Desktop apps, complex option data       |

---

## Select Component

The `Select` component is a thin wrapper around the native HTML `<select>` element.

**When to use:**

- In standard forms where native behavior is expected.
- When mobile accessibility is a top priority (it uses the device's native selection UI).
- When you only need to display simple text labels for options.

**Pros:**

- Inherits all native browser features and accessibility.
- Zero performance overhead.
- Familiar behavior for all users.

**Cons:**

- Visual appearance of the dropdown list cannot be changed (it's controlled by the browser/OS).
- Limited to plain text labels.

---

## Dropdown Component

The `Dropdown` component is a custom-built UI widget that provides a consistent look and feel across all platforms.

**When to use:**

- When the design requires a specific visual style that matches the rest of the application.
- When you need to show extra information (like descriptions) for each option.
- When you want a consistent experience regardless of the user's browser or OS.

**Pros:**

- Fully themeable and consistent with the design system.
- Supports rich content (e.g., descriptions under labels).
- Custom animations and transitions.

**Cons:**

- More complex than the native select.
- On mobile, it might be less ergonomic than the native picker.

---

## Quick Comparison Table

| Requirement                                   | Use Select | Use Dropdown |
| :-------------------------------------------- | :--------: | :----------: |
| Needs to look the same on Chrome and Safari   |            |      ✅      |
| Needs to work perfectly on mobile devices     |     ✅     |              |
| Needs to show "Option Name" and "Description" |            |      ✅      |
| Used in a simple login or contact form        |     ✅     |              |
| Part of a complex dashboard or settings page  |            |      ✅      |
