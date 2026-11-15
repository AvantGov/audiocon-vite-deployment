export default function kebabToTitleCase (str) {
  const acronyms = []; // Add words that should stay UPPERCASE
  
  return str
    ?.split('-')
    ?.map(word => {
      if (acronyms.includes(word.toLowerCase())) {
        return word.toUpperCase();
      }
      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    ?.join(' ');
};