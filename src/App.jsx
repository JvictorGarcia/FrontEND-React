import { AppBar, Box, CssBaseline, Toolbar, Typography } from "@mui/material";
import DrinkSearch from "./components/DrinkSearch";

function App() {
  return (
    <>
      <CssBaseline />

      <Box
        sx={{
          minHeight: "100vh",
          background: "linear-gradient(to right, #141e30, #243b55)",
          color: "white",
          pb: 5,
        }}
      >
        <AppBar position="static" sx={{ background: "#111" }}>
          <Toolbar>
            <Typography variant="h5">🍹 DrinkMaster</Typography>
          </Toolbar>
        </AppBar>

        <DrinkSearch />

        <Box
  sx={{
    mt: 10,
    pt: 4,
    pb: 3,
    textAlign: "center",
    borderTop: "1px solid rgba(255,255,255,0.15)",
    color: "#d6d6d6",
  }}
>
  <Typography variant="body1" sx={{ fontWeight: 600 }}>
    🍹 DrinkMaster
  </Typography>

  <Typography variant="body2" sx={{ mt: 1 }}>
    Projeto em React SPA utilizando API pública.
  </Typography>

  <Typography variant="body2" sx={{ mt: 2, color: "#ffb74d" }}>
    Desenvolvido por José Victor Garcia.
  </Typography>
</Box>
      </Box>
    </>
  );
}

export default App;