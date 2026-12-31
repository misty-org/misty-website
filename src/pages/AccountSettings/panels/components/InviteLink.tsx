import { useEffect, useState } from "react";

import { PaneLoading, RowItem, Text } from "@misty-ui/desktop";

import { CopyField } from "../../../Setup/CopyField";
import { fetchInviteCode } from "../../api";

export function InviteLink() {
  const [code, setCode] = useState("");
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let current = true;
    fetchInviteCode()
      .then((next) => {
        if (current) setCode(next);
      })
      .catch(() => {
        if (current) setFailed(true);
      });
    return () => {
      current = false;
    };
  }, []);

  return (
    <RowItem multiline className="block py-2">
      {failed ? (
        <Text wrap size="control" tone="muted">
          Your invite link isn't available right now.
        </Text>
      ) : code ? (
        <CopyField label="Your invite link" value={`${window.location.origin}/r/${code}`} />
      ) : (
        <PaneLoading label="Your invite link" inline />
      )}
    </RowItem>
  );
}
