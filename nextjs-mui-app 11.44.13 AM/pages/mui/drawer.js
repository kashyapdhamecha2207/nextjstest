import Drawer from "@mui/material/Drawer";
import Button from "@mui/material/Button";
import { useState } from "react";

export default function MuiDrawerPage() {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <h1>Drawer Page</h1>
      <Button variant="contained" onClick={() => setOpen(true)}>Open Drawer</Button>
      <Drawer anchor="left" open={open} onClose={() => setOpen(false)}>
        <div style={{ width: 250, padding: 20 }}>Hello, I am a Drawer!</div>
      </Drawer>
    </div>
  );
}
