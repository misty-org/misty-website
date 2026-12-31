import { NavLink } from "react-router";
import { Button, ButtonStack } from "@misty-ui/desktop";
import AuthCard from "../Auth/AuthCard";
import AuthShell from "../Auth/AuthShell";

export default function NotFound() {
  return (
    <AuthShell title="Page not found">
      <AuthCard>
        <ButtonStack>
          <Button variant="primary" padding="roomy" asChild>
            <NavLink to="/">Go home</NavLink>
          </Button>
        </ButtonStack>
      </AuthCard>
    </AuthShell>
  );
}
