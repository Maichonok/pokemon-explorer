import React from "react";
import { Alert, AlertTitle, Button, Box, Container } from "@mui/material";
import RefreshIcon from "@mui/icons-material/Refresh";

interface ErrorViewProps {
  message?: string;
  onRetry?: () => void;
}

export const ErrorView: React.FC<ErrorViewProps> = ({
  message = "Something went wrong while fetching data.",
  onRetry,
}) => {
  return (
    <Container maxWidth="sm">
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        minHeight="50vh"
      >
        <Alert
          severity="error"
          variant="outlined"
          action={
            onRetry && (
              <Button
                color="inherit"
                size="small"
                onClick={onRetry}
                startIcon={<RefreshIcon />}
              >
                Retry
              </Button>
            )
          }
          sx={{ width: "100%" }}
        >
          <AlertTitle>Error</AlertTitle>
          {message}
        </Alert>
      </Box>
    </Container>
  );
};
