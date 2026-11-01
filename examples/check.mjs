import fs from 'node:fs';
import path from 'node:path';

const readOutput = dir =>
  fs
    .readdirSync(dir)
    .map(file => fs.readFileSync(path.join(dir, file), 'utf8'))
    .join('\n');

const quoted = attribute => new RegExp(`["'\`]${attribute}["'\`]`);

const assertRemoved = (output, attributes) => {
  attributes.forEach(attribute => {
    if (quoted(attribute).test(output)) {
      throw new Error(`${attribute} was not removed`);
    }
  });
};

const assertKept = (output, attributes) => {
  attributes.forEach(attribute => {
    if (!output.includes(attribute)) {
      throw new Error(`${attribute} was removed`);
    }
  });
};

const [dir, ...args] = process.argv.slice(2);
const list = flag => {
  const index = args.indexOf(flag);
  return index === -1 ? [] : args[index + 1].split(',');
};

const output = readOutput(dir);
assertRemoved(output, list('--removed'));
assertKept(output, list('--kept'));
