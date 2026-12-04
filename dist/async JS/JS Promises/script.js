//fetch api
let api = 'https://jsonplaceholder.typicode.com/users';

async function getUsers() {
    try {
        let response = await fetch(api);
        if (!response.ok) {
            throw new error(`HTTP Status: ${response.status}`)
        }
        let data = await response.json();
        console.log(data)

    } catch (error) {
        console.error(error.message);
    }
}

getUsers();

//Promise.all()
let usersAPI = 'https://jsonplaceholder.typicode.com/users';
let postsAPI = 'https://jsonplaceholder.typicode.com/posts';
let commentsAPI = 'https://jsonplaceholder.typicode.com/comments';

async function getAllData() {
    try {
        let [usersResponse, postsResponse, commentsResponse] = await Promise.all([
            fetch(usersAPI),
            fetch(postsAPI),
            fetch(commentsAPI),
        ]);

        if (!usersResponse.ok) {
            throw new Error(`User API Status: ${usersResponse.status}`)
        }

        if (!postsResponse.ok) {
            throw new Error(`Posts API Satus: ${postsResponse.status}`);
        }

        if (!commentsResponse.ok) {
            throw new Error(`Comments API Status: ${commentsResponse.status}`);
        }

        let [users, posts, comments] = await Promise.all([
            usersResponse.json(),
            postsResponse.json(),
            commentsResponse.json(),
        ]);

        console.log("Users: ", users);
        console.log("Posts: ", posts);
        console.log("Comments: ", comments);
    } catch {
        console.error(error.message);
    }
}
getAllData();


// Promise.allSettled()
async function getData() {

    const p1 = Promise.resolve("Ali");
    const p2 = Promise.reject("Sara Error");
    const p3 = Promise.resolve("Ahmed");

    let results = await Promise.allSettled([
        p1,
        p2,
        p3,
    ])

    results.forEach((result) => {
        if (result.status === 'fulfilled') {
            console.log(result.value);
        }
        else {
            console.log(result.reason);
        }
    });
}
getData();