import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";

export default function MuiCardPage() {
  return (
    <div>
      <h1>Card Page</h1>
      <Card sx={{ maxWidth: 300 }}>
        <CardContent>
          <Typography variant="h5">MUI Card</Typography>
          <Typography variant="body2">This is a simple card.</Typography>
        </CardContent>
      </Card>
    </div>
  );
}
