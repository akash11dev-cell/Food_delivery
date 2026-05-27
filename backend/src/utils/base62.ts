const ALPHABET = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';


/**
 * 
 * @param num ==
 * @returns 
 *  1245
 */
export const encode = (num: number): string => {
   if (num === 0) return ALPHABET[0];
   let arr = []
   let base = 62
   while (num > 0) {
      let remainder = num % base
      arr.push(ALPHABET[remainder])
      num = Math.floor(num / base)

   }
   return arr.reverse().join('')
}
export const decode = (str: string): number => {
   let num = 0
   let base = 62
   for (let i = 0; i < str.length; i++) {
      const char = str[i]
      const power = str.length - 1 - i
      const index = ALPHABET.indexOf(char)
      num += index * Math.pow(base, power)
   }
   return num
}

