async function getPost() {
    try {
        const res = await fetch("https://jsonplaceholder.typicode.com/posts/5");
        const data = await res.json();
        console.log(data);
    } catch (error) {
        console.log("Error:", error);
    }
}

getPost();
