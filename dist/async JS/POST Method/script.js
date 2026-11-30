const url = 'https://jsonplaceholder.typicode.com/posts';
const container = document.querySelector('#posts-container');
const form = document.querySelector('#post-form');
const titleInput = document.querySelector('#title-input');

//1: GET
async function getPosts() {
    const response = await fetch(url + '?_limit=4');
    const posts = await response.json();

    container.innerHTML = '';
    posts.forEach(post => {
        container.innerHTML += `
        <div id="post-${post.id}" style="border: 1px solid #ccc; padding: 10px; margin: 10px 0;">
        <h3>${post.title}</h3>
        <button onclick="updatePost(${post.id})">Edit (PUT)</button>
        <button onclick="deletePost(${post.id})">Delete (DELETE)</button>
        </div>
        `
    });
}

//2: POST
form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const newTitle = titleInput.value;

    const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: newTitle, userId: 1 })
    });

    const newPost = await response.json();

    container.innerHTML = `
        <div id="post-${newPost.id}" style="border: 2px solid green; padding: 10px; margin: 10px 0;">
            <h3>${newPost.title} (New!)</h3>
            <button onclick="updatePost(${newPost.id})">Edit (PUT)</button>
            <button onclick="deletePost(${newPost.id})">Delete (DELETE)</button>
        </div>
    ` + container.innerHTML;

    titleInput.value = '';
});

//3: PUT
async function updatePost(id) {
    const updateText = prompt('New Title Linked');
    if (!updateText) return;

    const response = await fetch(`${url}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: updateText })
    });
    const updatePost = await response.json();
    document.querySelector(`#post-${id} h3`).textContent = updatePost.title;
}


//4: DELETE
async function deletePost(id) {
    await fetch(`${url}/${id}`, {
        method: 'DELETE'
    });
    document.querySelector(`#post-${id}`).remove();
}

getPosts();