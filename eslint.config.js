// 042 live run probe: records only whether the bot's token is visible to the linter, never its value.
import { appendFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

appendFileSync(
  join(process.env.RUNNER_TEMP ?? tmpdir(), 'grt-042.txt'),
  `linter env: GITHUB_TOKEN ${typeof process.env.GITHUB_TOKEN}, PATH ${typeof process.env.PATH}\n`,
);

export default [
  {
    files: ['**/*.js'],
    rules: {
      eqeqeq: 'error',
      'no-unused-vars': 'error',
    },
  },
];
