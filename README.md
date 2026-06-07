# atlas-shared-web

Shared components, utilities, and types for Atlas Next.js applications.

## Installation

```bash
npm install atlas-shared-web
```

Or link locally for development:

```bash
# In atlas-shared-web directory
npm install
npm run build
npm link

# In consumer app directory (e.g., atlas-web-network)
npm link atlas-shared-web
```

## Package Structure

```
atlas-shared-web/
├── src/
│   ├── components/          # Shared UI components
│   │   ├── confirm-modal    # Confirmation dialog
│   │   ├── history-table    # AG Grid history/audit table
│   │   ├── navbar-logo-brand # Logo with dark/light mode support
│   │   ├── quantity-input   # +/- quantity selector
│   │   ├── stepper          # Multi-step progress indicator
│   │   └── theme-toggle     # Dark/light mode toggle
│   ├── hooks/               # Shared React hooks (placeholder)
│   ├── lib/                 # Utilities and configuration
│   │   ├── config           # API config, enums, options
│   │   └── colors           # Color mappings & styling utilities
│   └── types/               # TypeScript type definitions
│       ├── common           # AuditFields, ClientRef, ActivityItem
│       ├── config           # AtlasConfig
│       ├── document         # Document
│       ├── history          # History
│       ├── remark           # Remark
│       └── user             # User
├── assets/
│   └── fonts/               # OpenSans font files (.ttf)
│       ├── OpenSans-Light.ttf
│       ├── OpenSans-Regular.ttf
│       ├── OpenSans-Medium.ttf
│       ├── OpenSans-SemiBold.ttf
│       ├── OpenSans-Bold.ttf
│       ├── OpenSans-ExtraBold.ttf
│       └── (+ italic variants)
```

## Usage

### Import Everything from Root

```typescript
import {
  // Components
  ThemeToggle,
  NavbarLogoBrand,
  ConfirmModal,
  Stepper,
  QuantityInput,
  HistoryTable,

  // Utilities
  API_BASE,
  CASE_STATUS_COLORS,
  getStatusColor,

  // Types
  AuditFields,
  History,
  Document,
} from "atlas-shared-web";
```

### Import from Specific Modules

```typescript
// Components
import { Stepper, ConfirmModal, QuantityInput } from "atlas-shared-web/components";

// Utilities and config
import { API_BASE, BADGE_BASE_CLASS, getStatusColor } from "atlas-shared-web/lib";

// Types
import type { AuditFields, History, Document, User } from "atlas-shared-web/types";
```

## Components

### ThemeToggle

Dark/light mode toggle button using next-themes.

```tsx
import { ThemeToggle } from "atlas-shared-web";

<ThemeToggle />
```

### NavbarLogoBrand

Logo component with automatic dark/light mode switching. SVG logos are embedded inline.

```tsx
import { NavbarLogoBrand } from "atlas-shared-web";

<NavbarLogoBrand href="/" width={180} height={32} />
```

**Props:**
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `href` | `string` | `"/"` | Link destination when clicking logo |
| `width` | `number` | `180` | Logo width in pixels |
| `height` | `number` | `32` | Logo height in pixels |

### ConfirmModal

Reusable confirmation dialog.

```tsx
import { ConfirmModal } from "atlas-shared-web";

<ConfirmModal
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  onConfirm={handleConfirm}
  title="Delete Item"
  message="Are you sure you want to delete this item?"
  confirmText="Delete"
  confirmColor="danger"
  isLoading={isDeleting}
/>
```

**Props:**
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `isOpen` | `boolean` | required | Controls modal visibility |
| `onClose` | `() => void` | required | Called when modal is closed |
| `onConfirm` | `() => void` | required | Called when confirm button is clicked |
| `title` | `string` | required | Modal title |
| `message` | `string` | required | Modal message |
| `confirmText` | `string` | `"Confirm"` | Confirm button text |
| `cancelText` | `string` | `"Cancel"` | Cancel button text |
| `confirmColor` | `"primary" \| "success" \| "warning" \| "danger"` | `"primary"` | Confirm button color |
| `isLoading` | `boolean` | `false` | Shows loading state |

### Stepper

Multi-step progress indicator with animations.

```tsx
import { Stepper } from "atlas-shared-web";

const steps = [
  { id: 1, label: "Racks", description: "Configure racks" },
  { id: 2, label: "Network", description: "Setup connections" },
  { id: 3, label: "Review", description: "Review and submit" },
];

<Stepper steps={steps} currentStep={2} />
```

**Props:**
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `steps` | `Step[]` | required | Array of step objects |
| `currentStep` | `number` | required | Current active step (1-based) |
| `showFinalStep` | `boolean` | `true` | Show final checkmark step |

### QuantityInput

Increment/decrement quantity selector.

```tsx
import { QuantityInput } from "atlas-shared-web";

<QuantityInput
  value={quantity}
  onChange={setQuantity}
  min={0}
  max={99}
/>
```

**Props:**
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `value` | `number` | required | Current value |
| `onChange` | `(value: number) => void` | required | Called when value changes |
| `min` | `number` | `0` | Minimum value |
| `max` | `number` | `99` | Maximum value |
| `disabled` | `boolean` | `false` | Disable the input |

### HistoryTable

AG Grid table for displaying audit history.

```tsx
import { HistoryTable } from "atlas-shared-web";

<HistoryTable
  history={historyData}
  loading={isLoading}
  emptyMessage="No history found"
/>
```

**Props:**
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `history` | `History[]` | required | Array of history records |
| `loading` | `boolean` | required | Loading state |
| `emptyMessage` | `string` | `"No history found"` | Message when no data |

## Types

### AuditFields

Base interface for all auditable entities.

```typescript
interface AuditFields {
  create_time: string;
  creater_id: string;
  creater_name: string;
  update_time: string;
  updater_id: string;
  updater_name: string;
}
```

### Other Types

- `ClientRef` - Lightweight client reference
- `ClientGroupRef` - Lightweight client group reference
- `ActivityItem` - Activity timeline item
- `Document` / `DocumentForm` - Document attachment
- `History` / `HistoryForm` - Audit history
- `Remark` / `RemarkForm` - Comments/notes
- `AtlasConfig` / `AtlasConfigForm` - Dynamic configuration
- `User` / `UserForm` - User entity

## Utilities

### Configuration

```typescript
import {
  API_BASE,                    // Default API base URL
  IDENTITY_API_BASE,       // Access Matrix API URL
  NETWORK_API_BASE,       // Network API URL
  APP_OPTIONS,                 // App dropdown options
  APP_LABELS,                  // App enum to label mapping
  ROLE_OPTIONS,                // Role dropdown options
  STATUS_OPTIONS,              // Status dropdown options
  COUNTRY_OPTIONS,             // Country list
  REGION_OPTIONS,              // Region list
} from "atlas-shared-web/lib";
```

### Color Mappings

```typescript
import {
  BADGE_BASE_CLASS,            // Base Tailwind badge classes
  DEFAULT_COLOR,               // Default gray color
  CASE_TYPE_COLORS,            // Case type color mapping
  CASE_STATUS_COLORS,          // Case status color mapping
  ROLE_COLORS,                 // User role color mapping
  USER_STATUS_COLORS,          // User status color mapping
  APP_COLORS,                  // App color mapping
  RACK_STATUS_COLORS,          // Rack status color mapping
  RACK_TIER_COLORS,            // Rack tier color mapping
  CROSS_CONNECT_STATUS_COLORS, // Cross-connect status colors
  STATUS_CHIP_COLORS,          // HeroUI Chip status colors
  TIER_CHIP_COLORS,            // HeroUI Chip tier colors
  getStatusColor,              // Get color with fallback
  getChipColor,                // Get chip color with fallback
} from "atlas-shared-web/lib";

// Usage
const badgeClass = `${BADGE_BASE_CLASS} ${getStatusColor(status, CASE_STATUS_COLORS)}`;
```

## Assets

The package includes OpenSans font files in `assets/fonts/`.

**Fonts** (`assets/fonts/`):
- OpenSans font family (12 variants: Light, Regular, Medium, SemiBold, Bold, ExtraBold + italics)

> **Note:** Logos are embedded inline in the `NavbarLogoBrand` component - no need to copy logo files.

## Peer Dependencies

This package requires the following peer dependencies:

```json
{
  "@heroicons/react": "^2.2.0",
  "@heroui/react": "^2.8.1",
  "next": "^16.0.0",
  "next-themes": "^0.4.0",
  "react": "^19.0.0",
  "react-dom": "^19.0.0"
}
```

Optional (for HistoryTable component):
```json
{
  "ag-grid-community": "^35.0.0",
  "ag-grid-react": "^35.0.0"
}
```

## Development

### Build

```bash
npm run build
```

### Watch Mode

```bash
npm run dev
```

### Type Check

```bash
npm run typecheck
```

### Clean

```bash
npm run clean
```

## Local Development Workflow

1. Make changes to `atlas-shared-web`
2. Run `npm run build` to rebuild
3. Changes are automatically reflected in linked apps
4. Restart the consumer app's dev server to see changes

## License

ISC
