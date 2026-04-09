import { cpSync, existsSync, rmSync } from 'fs';
import { join } from 'path';

const sourceDir = join(process.cwd(), 'frontend', 'dist');
const targetDir = join(process.cwd(), 'backend', 'dist');

console.log('Copying frontend build files to backend...');

// Remove existing dist folder in backend if it exists
if (existsSync(targetDir)) {
  rmSync(targetDir, { recursive: true, force: true });
}

// Copy frontend dist to backend
try {
  cpSync(sourceDir, targetDir, { recursive: true });
  console.log('✅ Frontend build files copied successfully');
  console.log(`📁 Files copied from ${sourceDir} to ${targetDir}`);
} catch (error) {
  console.error('❌ Failed to copy frontend build files:', error.message);
  process.exit(1);
}