import { Button, ButtonStack } from "@misty-ui/desktop";

interface AuthSubmitButtonProps {
  idleLabel: string;
  loading: boolean;
  disabled?: boolean;
}

export default function AuthSubmitButton({
  idleLabel,
  loading,
  disabled,
}: AuthSubmitButtonProps) {
  return (
    <ButtonStack>
      <Button
        type="submit"
        variant="primary"
        padding="roomy"
        disabled={disabled || loading}
        aria-busy={loading}
      >
        {idleLabel}
      </Button>
    </ButtonStack>
  );
}
