import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readFileSync,
  rmSync,
  statSync,
  utimesSync,
  writeFileSync,
} from 'node:fs';
import { join } from 'node:path';
import * as esbuild from 'esbuild';

// `lambdas/health` is a local-simulator example only and is deliberately
// excluded -- it is never deployed.
const DEPLOYABLE_LAMBDAS = {
  session: 'lambdas/session/index.ts',
  'current-membership': 'lambdas/households/current.ts',
  'create-household': 'lambdas/households/create.ts',
  profile: 'lambdas/households/profile.ts',
  'family-directory': 'lambdas/households/directory.ts',
  'create-child': 'lambdas/households/children.ts',
  'remove-child': 'lambdas/households/removeChild.ts',
  'recovery-email': 'lambdas/households/recoveryEmail.ts',
  'create-parent': 'lambdas/households/createParent.ts',
  'activate-parent': 'lambdas/households/activateParent.ts',
  'pending-parent-actions': 'lambdas/households/pendingParentActions.ts',
  'reset-child-password': 'lambdas/households/resetChildPassword.ts',
  'pre-signup': 'lambdas/pre-signup/index.ts',
} as const;

const BUILD_DIR = join(process.cwd(), '.lambda-build');
// ZIP's DOS timestamp format starts in 1980. Give every entry the same valid
// timestamp so an unchanged Lambda source produces the same release hash.
const REPRODUCIBLE_ZIP_TIME = new Date('1980-01-01T00:00:00.000Z');

interface BuildResult {
  name: string;
  zipPath: string;
  sha256: string;
  sourceCodeHash: string;
  sizeBytes: number;
}

async function buildLambda(name: string): Promise<BuildResult> {
  const relativeEntry = DEPLOYABLE_LAMBDAS[name as keyof typeof DEPLOYABLE_LAMBDAS];
  const entry = relativeEntry && join(process.cwd(), relativeEntry);
  if (!existsSync(entry)) {
    throw new Error(`No entry point configured for ${name}.`);
  }

  const outDir = join(BUILD_DIR, name);
  rmSync(outDir, { recursive: true, force: true });
  mkdirSync(outDir, { recursive: true });

  const outfile = join(outDir, 'index.js');
  await esbuild.build({
    entryPoints: [entry],
    outfile,
    bundle: true,
    platform: 'node',
    target: 'node20',
    format: 'cjs',
    // Lambda validation messages share the typed English catalog with the PWA.
    // Vite handles `?raw` in browser builds; esbuild needs an explicit text loader.
    loader: { '.yml': 'text' },
    // Handler-only entry: no browser globals, no dev-only local-Cognito
    // branches are excluded here (they are gated by env vars at runtime,
    // not build time, so this bundles the same code path production uses).
  });

  const zipPath = join(BUILD_DIR, `${name}.zip`);
  rmSync(zipPath, { force: true });
  // Force CommonJS unambiguously inside the artifact, regardless of this
  // repo's own root `package.json` ("type": "module") or whatever the
  // Lambda runtime's default resolution would otherwise infer.
  const packagePath = join(outDir, 'package.json');
  writeFileSync(packagePath, JSON.stringify({ type: 'commonjs' }) + '\n');
  const catalogPath = join(outDir, 'en.yml');
  copyFileSync(join(process.cwd(), 'src', 'i18n', 'en.yml'), catalogPath);
  // `zip` (not a new dependency) keeps the artifact reproducible without
  // adding an archiving library for one build step.
  utimesSync(outfile, REPRODUCIBLE_ZIP_TIME, REPRODUCIBLE_ZIP_TIME);
  utimesSync(packagePath, REPRODUCIBLE_ZIP_TIME, REPRODUCIBLE_ZIP_TIME);
  utimesSync(catalogPath, REPRODUCIBLE_ZIP_TIME, REPRODUCIBLE_ZIP_TIME);
  execFileSync('zip', ['-qX', zipPath, 'index.js', 'package.json', 'en.yml'], { cwd: outDir });

  const bytes = readFileSync(zipPath);
  const sha256 = createHash('sha256').update(bytes).digest('hex');
  const sourceCodeHash = createHash('sha256').update(bytes).digest('base64');
  const sizeBytes = statSync(zipPath).size;

  return { name, zipPath, sha256, sourceCodeHash, sizeBytes };
}

async function main(): Promise<void> {
  const requested = process.argv.slice(2);
  const knownNames = Object.keys(DEPLOYABLE_LAMBDAS);
  const names = requested.length > 0 ? requested : knownNames;

  for (const name of names) {
    if (!knownNames.includes(name)) {
      throw new Error(`"${name}" is not a deployable Lambda. Known: ${knownNames.join(', ')}`);
    }
  }

  for (const name of names) {
    const result = await buildLambda(name);
    console.log(result.zipPath, result.sha256);
  }
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
