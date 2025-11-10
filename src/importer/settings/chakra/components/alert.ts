import { defineStyleConfig } from "@chakra-ui/styled-system";

const Alert = defineStyleConfig({
  baseStyle: (props) => ({
    container: {
      backgroundColor: props.status === "info" ? "var(--csv-color-background-modal)" : "",
      border: "1px solid var(--csv-color-border)",
      borderRadius: "var(--csv-border-radius-2)",
      fontWeight: "400",
    },
    title: {
      color: "inherit",
    },
    description: {
      color: "inherit",
    },
    icon: {
      color: "inherit",
    },
  }),
});

export { Alert };
