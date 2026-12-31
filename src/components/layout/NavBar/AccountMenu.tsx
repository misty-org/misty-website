import {
  Avatar,
  AvatarFallback,
  AvatarImage,
  DropdownMenu,
  DropdownMenuContent,
  MenuItem,
  MenuSeparator,
  MenuTrigger,
} from "@misty-ui/desktop";

export default function AccountMenu({
  initials,
  picture,
  outline,
  onOpenSettings,
  onSignOut,
}: {
  initials: string;
  picture?: string;
  outline?: string;
  onOpenSettings: () => void;
  onSignOut: () => void;
}) {
  return (
    <DropdownMenu>
      <MenuTrigger
        iconOnly
        label="Open account menu"
        icon={
          <Avatar size="sm" outline={outline}>
            {picture ? <AvatarImage src={picture} alt="" /> : null}
            <AvatarFallback>{initials}</AvatarFallback>
          </Avatar>
        }
      />
      <DropdownMenuContent align="end" width="md">
        <MenuItem label="Settings" onSelect={onOpenSettings} />
        <MenuSeparator />
        <MenuItem label="Sign out" danger onSelect={onSignOut} />
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
