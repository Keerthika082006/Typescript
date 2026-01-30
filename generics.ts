//Generic means reusable code that works with any data type, while still keeping type safety.
//without generic
// function identity(value: any) {
//   return value;
// }

// let result = identity(10);
// result.toUpperCase(); // ❌ no error, but runtime crash

//------------------------------------------------

//with generic
function identity1<T>(value: T): T {
  return value;
}

let num = identity1<number>(10);
console.log(num);

// num.toUpperCase(); ❌ error (safe)

let str = identity1<string>("hello");
console.log(str);

// str.toUpperCase(); ✅
