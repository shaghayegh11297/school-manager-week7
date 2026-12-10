import chalk from 'chalk';

export function printError(message) {
  console.log(chalk.red(`ERROR: ${message}`));
}

export function notFoundMessage(type, idText) {
  return `${type} with ID ${idText} does not exist`;
}

export function isDigits(text) {
  if (typeof text !== 'string' || text === '') {
    return false;
  }

  for (const character of text) {
    if (!'0123456789'.includes(character)) {
      return false;
    }
  }

  return true;
}

export function findById(items, idText) {
  if (!isDigits(idText)) {
    return undefined;
  }

  for (const item of items) {
    if (item.id === Number(idText)) {
      return item;
    }
  }

  return undefined;
}

export function generateUniqueId(items) {
  if (items.length >= 100000) {
    throw new Error('No available IDs');
  }

  let id = Math.floor(Math.random() * 100000);

  while (findById(items, String(id)) !== undefined) {
    id = Math.floor(Math.random() * 100000);
  }

  return id;
}

export function isValidDate(text) {
  if (typeof text !== 'string') {
    return false;
  }

  const parts = text.split('-');

  if (parts.length !== 3) {
    return false;
  }

  const [yearText, monthText, dayText] = parts;

  if (yearText.length !== 4 || monthText.length !== 2 || dayText.length !== 2) {
    return false;
  }

  if (!isDigits(yearText) || !isDigits(monthText) || !isDigits(dayText)) {
    return false;
  }

  const year = Number(yearText);
  const month = Number(monthText);
  const day = Number(dayText);

  if (month < 1 || month > 12) {
    return false;
  }

  const daysInMonth = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

  const isLeapYear = year % 400 === 0 || (year % 4 === 0 && year % 100 !== 0);

  if (isLeapYear) {
    daysInMonth[1] = 29;
  }

  return day >= 1 && day <= daysInMonth[month - 1];
}
