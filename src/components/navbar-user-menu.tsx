'use client';
import {
  Button,
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
  DropdownSection,
} from "@heroui/react";
import { UserCircleIcon } from "@heroicons/react/24/outline";

export interface NavbarUserMenuUser {
  user_name: string;
}

export interface NavbarUserMenuProps {
  user?: NavbarUserMenuUser | null;
  loginPath?: string;
  changePasswordPath?: string;
  logoutPath?: string;
}

export default function NavbarUserMenu({
  user,
  loginPath = "/identity/auth/login",
  changePasswordPath = "/identity/auth/change-password",
  logoutPath = "/identity/auth/logout",
}: NavbarUserMenuProps) {
  if (!user) {
    return (
      <Button
        color="danger"
        variant="solid"                                                                                                               
        className="font-bold"  
        onPress={() => location.href = loginPath}
      >
        Sign In
      </Button>
    );
  }

  return (
    <Dropdown placement="bottom-end">
      <DropdownTrigger>
        <Button variant="bordered" isIconOnly className="rounded-full border-default-200">
          <UserCircleIcon className="w-6 h-6" />
        </Button>
      </DropdownTrigger>
      <DropdownMenu aria-label="User menu">
        <DropdownSection showDivider>
          <DropdownItem key="user-info" isReadOnly className="opacity-100 cursor-default">
            <span className="font-semibold">{user.user_name}</span>
          </DropdownItem>
        </DropdownSection>
        <DropdownSection showDivider>
          <DropdownItem
            key="logout"
            color="danger"
            className="text-danger"
            onPress={() => location.href = logoutPath}
          >
            Sign Out
          </DropdownItem>
        </DropdownSection>
        <DropdownSection>
          <DropdownItem key="change-password" onPress={() => location.href = changePasswordPath}>
            Change Password
          </DropdownItem>
        </DropdownSection>
      </DropdownMenu>
    </Dropdown>
  );
}
