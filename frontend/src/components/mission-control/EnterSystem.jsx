import Button from "../ui/Button";

function EnterSystem({ onClick }) {
  return (
    <Button
      variant="primary"
      onClick={onClick}
    >
      ENTER SYSTEM
    </Button>
  );
}

export default EnterSystem;