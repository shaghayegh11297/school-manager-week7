import promptSync from 'prompt-sync';
import { parseCommand } from './commandParser.js';

const prompt = promptSync();

console.log('Welcome to School Manager!');
console.log('Enter a command or type EXIT to quit.');

let running = true;

while (running) {
  const command = prompt('> ');

  if (command.trim().toUpperCase() === 'EXIT') {
    running = false;
    console.log('Goodbye!');
  } else {
    parseCommand(command);
  }
}
