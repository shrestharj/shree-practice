const original = {
    name: "Shrestha",
    skills: ["js", "react"],
    meta: { city: "delhi" },
    note: undefined,
};

const deepCopy = JSON.parse(JSON.stringify(original))

deepCopy.skills.push("ts");
deepCopy.meta.city = "ggn";

deepCopy.name = "shrestha(deep copy)";

console.log("original:", original);
console.log("deep copy:", deepCopy);