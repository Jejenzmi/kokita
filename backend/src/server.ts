import { createApp } from './app.js';
import { config } from './config/index.js';

const app = createApp();
app.listen(config.port, () => {
  console.log(`\n🌶️  ERP KOKITA backend running → http://localhost:${config.port}`);
  console.log(`    Health: http://localhost:${config.port}/health\n`);
});
