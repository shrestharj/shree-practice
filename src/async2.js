async function getPost() {
    try {
        let post = await fetch("https://jsonplaceholder.typicode.com/posts/10")
        let res = await post.json();
        console.log(res);
    }
    catch (error) {
        console.log("error:", error);
    }
}
getPost();