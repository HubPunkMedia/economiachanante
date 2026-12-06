import { readFile, writeFile, readdir, stat } from 'node:fs/promises';
import { join } from 'node:path';
import { PNG } from 'pngjs';
import jpeg from 'jpeg-js';

const dir = 'public/images';
const files = (await readdir(dir)).filter((f) => /\.png$/i.test(f));
let made = 0;
for (const file of files) {
  const src = join(dir, file);
  const dst = join(dir, file.replace(/\.png$/i, '.jpg'));
  const [s, d] = await Promise.all([stat(src), stat(dst).catch(() => null)]);
  if (d && d.mtimeMs >= s.mtimeMs) continue;
  const png = PNG.sync.read(await readFile(src));
  const out = jpeg.encode({ data: png.data, width: png.width, height: png.height }, 82);
  await writeFile(dst, out.data);
  made++;
}
console.log(`prepare-images: ${made} JPG generados de ${files.length} PNG`);