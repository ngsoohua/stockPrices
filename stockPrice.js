




function getDistinctCountBruteForce(arr, d) {
  
  const arrLength = arr.length;
  let count = 0;
  for(let i=0 ; i< arrLength; i++){
    for(let j=i+1; j<arrLength; j++){
      for(let k=j+1; k<arrLength; k++){
      
        if((arr[i] + arr[j] + arr[k])%d===0){
          count ++;
        }
      
      }

    }


  }
  return count;
}








const main = async()=>{
  // Stock Prices

  // Given an array of integers representing daily stock prices, count the number of distinct triplets (i, j, k) such that:
  // i < j < k
  // (arr[i] + arr[j] + arr[k]) is divisible by a given integer d
  // Function Description
  
  // Complete the function:
  // function getDistinctCount(arr, d)
  
  // Parameters:
  
  // arr: an array of integers, strictly increasing daily stock prices
  // d: an integer divisor
  
  // Returns:
  // int: the number of distinct triplets (i, j, k) where i < j < k and (arr[i] + arr[j] + arr[k]) % d == 0
  
  // Example
  // Input:
  // arr = [2, 4, 6, 8]
  // d = 3
  
  // Output:
  // 2
  
  // Explanation:
  // The valid triplets are:
  // (2, 4, 8) -> sum = 14 -> divisible by 3
  // (4, 6, 8) -> sum = 18 -> divisible by 3
  
  // So, the result is 2

  // const count = getDistinctCountBruteForce([2, 4, 6, 8], 3);
  const count = getDistinctCountOptimized([2, 4, 6, 8], 3);
  console.log('count : ', count);

}
main();
