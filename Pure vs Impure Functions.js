// Pure
function addPure(a, b) {
    return a + b;
}

// Impure
let counter = 0;
function addImpure(num) {
    counter += num;
    return counter;
}
