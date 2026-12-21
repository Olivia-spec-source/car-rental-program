// 1. Define a function named calculateTotal that accepts two inputs: price and quantity
2
function calculateTotal (price, quantity)
3    
// 2. Calculate the total by multiplying price by quantity
4    
set total = price * quantity
5    
6    
// 3. Return the calculated total value
7    
return total
8
end FUNCTION
9
10
// 4. Call the function with specific values (10 and 3) and store the result
11
set result = calculateTotal(10, 3)
12
13
// 5. Print the final message combining text and the result
14
print "Total Price: $" + result