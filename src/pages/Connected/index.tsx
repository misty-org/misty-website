import { Text } from "@misty-ui/desktop";
import AuthShell from "../Auth/AuthShell";

export default function Connected() {
  return (
    <AuthShell title="You're connected">
      <Text wrap size="body" tone="muted" className="text-center">
        Go back to Misty to use it. You can close this tab.
      </Text>
    </AuthShell>
  );
}
