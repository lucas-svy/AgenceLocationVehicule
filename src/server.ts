import composerApplication from "./infrastructure/composition";

const PORT = Number(process.env.PORT) || 3000;

const app = composerApplication();

app.listen(PORT, () => {
  console.log(`API démarrée sur http://localhost:${PORT}`);
});
