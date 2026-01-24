const person1 = {
    fname: "shrestha",
    lname: "Raj",
    fullData: function (age, job) {
        return `${this.fname}${this.lname} is ${age} yr old and works as a${job}`;
    }
};

const person2 = {
    fname: "sanjeev",
    lname: "kr"
};

// call-> calls immediately , arguments separate
console.log(person1.fullData.call(person2, 27, "engineer"));

// apply-> calls immediately , arguments as array
console.log(person1.fullData.apply(person2, [29, "designer"]));

// bind->doesnt call immediately, returns a new function

const boundFunc = person1.fullData.bind(person2, 35, "teacher");
console.log(boundFunc());