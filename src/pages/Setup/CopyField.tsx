import { CopyButton, RowGroup, RowItem, Text } from "@misty-ui/desktop";

export function CopyField({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid gap-1.5">
      <Text size="meta" tone="muted">
        {label}
      </Text>
      <RowGroup>
        <RowItem multiline className="justify-between">
          <Text wrap size="meta" tone="default" className="min-w-0 flex-1 [overflow-wrap:anywhere]">
            {value}
          </Text>
          <CopyButton value={value} label={`Copy ${label.toLowerCase()}`} />
        </RowItem>
      </RowGroup>
    </div>
  );
}
