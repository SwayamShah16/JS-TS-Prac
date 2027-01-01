function display<T>(arg:T):T{
    return arg;
}

console.log(display<string>("Hello World"));
console.log(display<number>(123));
