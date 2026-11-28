/*
You are given an array prices where prices[i] is the price of a given stock on the ith day.

You want to maximize your profit by choosing a single day to buy one stock and choosing a different day in the future to sell that stock.

Return the maximum profit you can achieve from this transaction. If you cannot achieve any profit, return 0.

Example 1:
Input: prices = [7,1,5,3,6,4]
Output: 5
Explanation: Buy on day 2 (price = 1) and sell on day 5 (price = 6), profit = 6-1 = 5.

Example 2:
Input: prices = [7,6,4,3,1]
Output: 0
Explanation: In this case, no transactions are done and the max profit = 0.

Constraints:
    1 <= prices.length <= 10^5
    0 <= prices[i] <= 10^4

Pattern: Single pass, running min (Kadane shaped)
*/

function maxProfit(prices: number[]): number {
    let minPrice = Infinity;
    let maxProfit = 0;
    
    for (const price of prices) {
        // Update minimum price seen so far
        minPrice = Math.min(minPrice, price);
        // Calculate profit if we sold today
        maxProfit = Math.max(maxProfit, price - minPrice);
    }
    
    return maxProfit;
}

// Test cases
console.log("Test 1:", maxProfit([7, 1, 5, 3, 6, 4])); // 5
console.log("Test 2:", maxProfit([7, 6, 4, 3, 1])); // 0
console.log("Test 3:", maxProfit([1, 2, 3, 4, 5])); // 4
console.log("Test 4:", maxProfit([5, 4, 3, 2, 1])); // 0
console.log("Test 5:", maxProfit([2, 4, 1])); // 2