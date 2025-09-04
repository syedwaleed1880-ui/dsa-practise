function sumOfDigits(num){
  let sum = 0;
  while(num>0){
    sum += num%10;//last digit add karna hai
    num= Math.floor(num/10);
    // last digit hata diya
  }
  return sum;
   
  } 
console.log(sumOfDigits(1234));
// 10 aayega