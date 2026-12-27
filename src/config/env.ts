import * as fs from 'fs';
import * as path from 'path';

// Load .env if it exists (built into Node 20.12+)
const envFile = path.resolve(__dirname, '../../.env');
if (fs.existsSync(envFile)) process.loadEnvFile(envFile);

const read = (name: string, fallback: string) => process.env[name]?.trim() || fallback;
const withSlash = (url: string) => (url.endsWith('/') ? url : `${url}/`);

export const env = {
  baseUrl: withSlash(read('BASE_URL', 'https://opensource-demo.orangehrmlive.com/web/index.php/')),
  apiUrl: withSlash(read('API_URL', 'https://opensource-demo.orangehrmlive.com/web/index.php/api/v2/')),
  adminUser: read('ORANGEHRM_USER', 'Admin'),
  adminPass: read('ORANGEHRM_PASS', 'admin123'),
  ci: !!process.env.CI,
  dataSource: read('DATA_SOURCE', 'json'),
  bookerUrl:  withSlash(read('BOOKER_URL', 'https://restful-booker.herokuapp.com/')),
  bookerUser: read('BOOKER_USER', 'admin'),
  bookerPass: read('BOOKER_PASS', 'password123'),
};