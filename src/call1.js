const car1 = {
    carName: "amaze",
    model: "s",
    getDetails: function (color, year) {
        return `${this.carName} ${this.model}  is of ${color} and launched in ${year}`;
    }
};

const car2 = {
    carName: "alto",
    model: "23"
}

console.log(car1.getDetails.apply(car2, ["red", 2023]));