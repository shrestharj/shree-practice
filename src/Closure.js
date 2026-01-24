var a = 10;
function person() {
    var b = 20;
    function child() {
        var c = 30;
        console.log(a, b);
    }
    child();
}
person();