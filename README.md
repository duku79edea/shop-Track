# shop-Tracker
## == vs ===

In JavaScript, `==` compares values after performing type conversion, while `===` compares both value 
and data type without converting them. What makes `==` surprising is that even an empty string can 
be considered equal to zero. For example, `0 == ""` returns `true`, even though zero and an empty string 
seem completely different. However, `0 === ""` returns `false` because their data types are different. 
This is why `===` is generally preferred: it avoids unexpected type conversions.
