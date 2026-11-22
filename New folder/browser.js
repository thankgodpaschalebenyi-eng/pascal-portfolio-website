//400 means bad request
//500 means  internet errow

const URL = "https://jsonplaceholder.typicode.com/posts";

// First is to select the element from our html to display the post
const container =
document.getElementById("");

//second step is to create the function to write to the container 
function displayPost(fetchedpost) {
    for( post of fetchedpost){
        const nweEl = document.createElement("h1");
        nweEl. innerText = post.title;
        container.appendChild(newEl);
    }
}
// Third step is to create the function to call the api and fetch the posts
async function fetchedpost() {
await
fetch("https://jsonplaceholder.typicode.com/posts")
.then((response) => {
    if (response.ok) return response.json();
})    
.then ((data) => displayPost(data))
.catch((error) => console.log("error occured",  error));

}
fetchedpost();


//<p style="text-align: center; position: absolute; 
  //  float: right; top: 10px; padding-left: 20%;">Lorem ipsum 
    //    dolor sit amet consectetur adipisicing 
      //  elit. Modi, corporis?</p>

function displayPost(fetchedpost){
    for(post of fetchedpost){
        const newEl = document.createElement("h3")
        newEl.innerText = post.title
        container.appendChild(newEl)
    }
}   

async function displayPost() {
    await
    fetch("http/")
    .then((response) => {
        if (response.ok) return response.json();
    })
    .then((data) => displayPost(data))
    .catch((error) => console.log("error occured", error));

}
fetchedpost();

async function displayPost() {
    await
    fetch("http")
    .then((response) => {
    if (response.ok) return response.json();
    })

}
