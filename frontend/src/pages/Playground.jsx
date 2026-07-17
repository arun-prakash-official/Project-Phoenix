import Button from "../components/ui/Button";

function Playground() {
  return (
    <div className="flex h-screen items-center justify-center gap-5 bg-slate-950">

      <Button>
        Enter System
      </Button>

      <Button variant="secondary">
        Download Resume
      </Button>

      <Button variant="danger">
        Shutdown
      </Button>

    </div>
  );
}

export default Playground;