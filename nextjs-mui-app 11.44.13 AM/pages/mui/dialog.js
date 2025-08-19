import { useState } from "react";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";

export default function MuiDialogPage() {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <h1>Dialog Page</h1>
      <Button variant="outlined" onClick={() => setOpen(true)}>Open Dialog</Button>
      <Dialog open={open} onClose={() => setOpen(false)}>
        <DialogTitle>Hello from MUI Dialog!</DialogTitle>
      </Dialog>
    </div>
  );
}
