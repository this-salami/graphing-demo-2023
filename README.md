# graphing-demo-2023

Very crude graphing software I made in the end of my Sophomore year of highschool. The current state is **very** laggy and unoptimized and the input element can be **victim** to _code injection_.

## GitHub Pages
GitHub Pages: [link](https://this-salami.github.io/graphing-demo-2023/).

## Code Injection

The current implementation for the input function gets rid of all whitespace in the string and makes `sin` => `Math.sin`, same for `cos` and `tan`. Then passes the expresion as body text in the `Function` constructor.

The parse math function returns this: `return Function(...keys, ``'use strict'; return (${str});``)(...values);`

### Injection example

Input: `(() => {let [add]=[(n)=>{return(n<=0?0:(n+add(n-1)))}]; return (Math.floor(add(x+5))-5) } )()`

In execution this will look like this (expanded it out so it's a little more clear):
```JS
return Function("x", `'use strict'; return (

(() => {
  let [add] = [(n) => { return ( n <= 0 ? 0 : (n + add(n - 1)) )}];
  return (Math.floor(add(x + 5)) - 5)
})()

);`)(x);
```

This allows for recursive calling, and _technically_ since you can now run (I believe) almost any function here, it makes the calculator super powerful (completely relying on **vanilla JS** and **unintentional**).

### Explanation

The reason for the brackets around `add` at assignment is because `letadd` is invalid, but `let[add]` is valid JS (Using destructing). Hence why `(n) => { return ( n <= 0 ? 0 : (n + add(n - 1)) )}` is also surrounded by brackets. 

This is also why there are parenthesis surrounding the values that are returned, because `returnmyvar` is invalid, but `return(myvar)` works!

## Future

This is definitely a project I want to revisit, there is so much room for improvement and I think this will be fun to improve upon!
