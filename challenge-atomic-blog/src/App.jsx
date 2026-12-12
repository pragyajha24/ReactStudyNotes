import {createContext,useState,useEffect,useContext} from "react";
import {faker} from "@faker-js/faker";

function createRandomPost(){
  return {
    title: `${faker.hacker.adjective()} ${faker.hacker.noun()}`,
    body : faker.hacker.phrase()
  }
}

// //1.CREATE A CONTEXT
// const PostContext = createContext();

export default function App(){
  //this callback function only runs at initial render, function under useState
  // const [posts, setPosts] = useState(function(){
  //   return Array.from({length:30}, ()=> createRandomPost())
  // });

  // // for input field
  // const [searchQuery,setSearchQuery] = useState("");

  // //dark-light mode
   const [isFakeDark , setIsFakeDark] = useState(false);

  // //Derived state. These are the posts that will actually be displayed
  // //here post are filtered by the searchQuery that we can type
  // function searchedPosts(){
  //   return searchQuery.length > 0 ? posts.filter(function(post){
  //     return `${post.title} ${post.body}`.toLowerCase().includes(searchQuery.toLowerCase())
  //   }) : posts;
  // }
  
  // //event handler function to add a new post
  // function handleAddPost(post){
  //   setPosts(function(posts){
  //     return [post,...posts]
  //   })
  // }

  // //event handler function to clear post
  // function handleClearPosts(){
  //   setPosts([]);
  // }


// Whenever `isFakeDark` changes, we toggle the `fake-dark-mode` class on the HTML element (see in "Elements" dev tool).
  useEffect(function() {
    document.documentElement.classList.toggle("fake-dark-mode")
  
  }, [isFakeDark])

  return (
    // //2.PROVIDE VALUE TO CHILD COMPONENTS
    // <PostContext.Provider value={{
    //   posts:searchedPosts(),
    //   onAddPost:handleAddPost,
    //   onClearPosts:handleClearPosts,
    //   searchQuery,
    //   setSearchQuery
    // }}> 
    <section>
      <button 
        onClick={() => setIsFakeDark((isFakeDark) =>     !isFakeDark)} className="btn-fake-dark-mode">
 
       {isFakeDark ? "☀️" : "🌙"}
      </button>

    <Header />
    <Main  />
    <Archive  />
    <Footer />
    </section>
    //</PostContext.Provider>
  )
}

function Header(){

  // //3.CONSUMING CONTEXT VALUE
  // const {onClearPosts} = useContext(PostContext);
  return (
    <header> 
    <h1> <span>⚛️</span>The Atomic Blog </h1>

    <div>
    <Results  />
    <SearchPosts  />
    <button onClick={onClearPosts}>Clear posts </button>
     </div>
    </header>
  )
}

function Results(){

  const {posts} = useContext(PostContext)

  return  <p> {posts.length} atomic posts found  </p>

}

function SearchPosts(){

  const {searchQuery,setSearchQuery} = useContext(PostContext)

  return (
    <input value={searchQuery} 
    onChange={(e) => setSearchQuery(e.target.value)}  placeholder="Search posts..."/>
  )
}


function  Main(){
  return (
    <main>
    <FormAddPost/>
    <Posts />
     </main>
  )
}

function FormAddPost(){

  const {onAddPost} = useContext(PostContext)

  const [title,setTitle] = useState("");
  const [body,setBody] = useState("");

  function handleSubmit(e){
    e.preventDefault();
    if (!body || !title) return;
    onAddPost({title,body});
    setTitle("");
    setBody("");
  }

  return (
    <form onSubmit = {handleSubmit}>
     <input
      value={title}
       onChange={(e)=> setTitle(e.target.value)} placeholder="Post title" />
    
    <textarea
     value={body} 
     onChange={(e) => setBody(e.target.value)}  placeholder="Post body" />

    <button> Add Post </button>
     </form>
  )
}


function Posts(){
  
  return (
    <section> 
      <List  />
    </section>
  )
}


function List(){
  const {posts} = useContext(PostContext)
return (
  <ul>

  {/* {console.log({posts})} */}
  {posts.map(function(post,i){
    return <li key={i}>
    <h3> {post.title} </h3>
    <p> {post.body} </p>
     </li>
  })}
  </ul>
)
}

function Archive(){

  const {onAddPost} = useContext(PostContext);

    // Here we don't need the setter function. We're only using state to store these posts because the callback function passed into useState (which generates the posts) is only called once, on the initial render. So we use this trick as an optimization technique, because if we just used a regular variable, these posts would be re-created on every render. We could also move the posts outside the components, but I wanted to show you this trick
  const [posts] = useState(() => Array.from({length:20}, () => createRandomPost()))

  const [showArchive,setShowArchive] = useState(false);

  return (
     <aside>
     <h2> Post archive</h2>
     <button onClick={() => setShowArchive((s) => !s)}> {showArchive ? "Hide archive posts" : "Show archive posts"} </button> 
     

{showArchive && (
  <ul>
  {posts.map(function(post,i){
    return <li key={i}> 
    
    <p> <strong> {post.title}:</strong> {post.body} </p>

<button onClick={() => onAddPost(post)}>  Add as new post </button>

    </li>
  })}



 </ul>) }

     </aside>
  )
}

function Footer(){
  return (

     <footer> &copy; by The Atomic Blog 2026</footer>
  )
}