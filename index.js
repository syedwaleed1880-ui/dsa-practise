//check if number is prime or not
function isPrime(n) {
  if (n < 2)
    return false;   // prime number start from 2
   for (let i=2; i<=Math.sqrt(n); i++) 
     {if (n% i=== 0) return false;// agar divisible hai toh prime nhi hai
     }
  return true;
}
console.log(isPrime(7));  // true
console.log(isPrime(9));  //false