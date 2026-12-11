import promptSync from 'prompt-sync';
import { parseCommand } from './command-parser.js';

const prompt = promptSync();

// Handle CTRL+C
process.on('SIGINT', () => {
  console.log('\nGoodbye!');
  process.exit(0);
});

console.log('Welcome to School Manager!');
console.log('Enter a command or type QUIT or q to exit.');

while (true) {
  const command = prompt('> ');
  parseCommand(command);
}
