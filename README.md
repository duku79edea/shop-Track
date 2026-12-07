# shop-Tracker
## == vs ===
In JavaScript, `==` compares values after performing type conversion, while `===` compares both value 
and data type without converting them. What makes `==` surprising is that even an empty string can 
be considered equal to zero. For example, `0 == ""` returns `true`, even though zero and an empty string 
seem completely different. However, `0 === ""` returns `false` because their data types are different. 
This is why `===` is generally preferred: it avoids unexpected type conversions.

More Examples: 
"2" == 2
 This is going to return true because the loose equality are checking or comparing between two values nothing else.
 "2" === 2
 This is going to return false because the strict equality are comparing between two values and also their data type. so these 2s are not of the same data type one is a string and another one is a number.
