import { Button, ButtonStack, InlineLink, Text } from "@misty-ui/desktop";

import { postProofForm } from "@/lib/accountProof";
import { ACCOUNT_PORTAL_URL } from "@/lib/site";
import AuthCard from "../Auth/AuthCard";
import AuthShell from "../Auth/AuthShell";

export default function PaymentFailedCard({
  proof,
  onBack,
}: {
  proof: string;
  onBack: () => void;
}) {
  return (
    <AuthShell title="Update your card">
      <AuthCard
        footer={
          <InlineLink className="text-control" onClick={onBack}>
            Back to sign in
          </InlineLink>
        }
      >
        <div className="grid gap-5">
          <Text wrap size="body" role="status" className="text-pretty">
            A payment for your plan failed, so your account is suspended. Your data is safe,
            and the account comes back once the payment goes through.
          </Text>
          <ButtonStack>
            <Button
              variant="primary"
              padding="roomy"
              onClick={() => postProofForm(ACCOUNT_PORTAL_URL, proof)}
            >
              Update card
            </Button>
          </ButtonStack>
        </div>
      </AuthCard>
    </AuthShell>
  );
}
