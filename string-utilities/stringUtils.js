function capitalize(str) {
  if (typeof str !== 'string' || str.length === 0) {
    return str;
  }
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function reverse(str) {
  const charArray = str.split('');
  const reversedArray = charArray.reverse();
  const reversedStr = reversedArray.join('');
  return reversedStr;
}

function contains(str, substr){
    if (!str || !substr) return false;
    return str.includes(substr);
}

module.exports = {capitalize, reverse, contains};