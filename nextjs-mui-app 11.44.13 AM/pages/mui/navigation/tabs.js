import { useState } from "react";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";

export default function MuiTabsPage() {
  const [value, setValue] = useState(0);

  return (
    <div>
      <h1>Tabs Page</h1>
      <Tabs value={value} onChange={(e, newValue) => setValue(newValue)}>
        <Tab label="Tab One" />
        <Tab label="Tab Two" />
        <Tab label="Tab Three" />
      </Tabs>
    </div>
  );
}
