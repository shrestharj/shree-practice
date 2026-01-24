function mul(a) {
    return function (b) {
        return function (c) {
            return function (d) {
                return a * b * c * d;
            }
        }
    }
}
var x = mul(10)(2)(3)(4);
console.log(x);
