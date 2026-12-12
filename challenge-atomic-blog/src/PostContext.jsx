import {createContext,useState} from "react";
import {faker} from "@faker-js/faker";

function createRandomPost(){
  return {
    title: `${faker.hacker.adjective()} ${faker.hacker.noun()}`,
    body : faker.hacker.phrase()
  }
}

//1.CREATE A CONTEXT
const PostContext = createContext();

  // Refractoring everything in this provider compoenent
 function PostProvider({children}) {
     const [posts, setPosts] = useState(function(){
    return Array.from({length:30}, ()=> createRandomPost())
  });

  // for input field
  const [searchQuery,setSearchQuery] = useState("");

  //Derived state. These are the posts that will actually be displayed
  //here post are filtered by the searchQuery that we can type
  function searchedPosts(){
    return searchQuery.length > 0 ? posts.filter(function(post){
      return `${post.title} ${post.body}`.toLowerCase().includes(searchQuery.toLowerCase())
    }) : posts;
  }
  
  //event handler function to add a new post
  function handleAddPost(post){
    setPosts(function(posts){
      return [post,...posts]
    })
  }

  //event handler function to clear post
  function handleClearPosts(){
    setPosts([]);
  }
    return (
       //2.PROVIDE VALUE TO CHILD COMPONENTS
    <PostContext.Provider
     value={{
      posts:searchedPosts(),
      onAddPost:handleAddPost,
      onClearPosts:handleClearPosts,
      searchQuery,
      setSearchQuery
    }}>
    {children}
     </PostContext.Provider>
    )
}

// creating custom hook
function usePosts(){
  const context =  useContext(PostContext);
  // so context in not accessed under App function component, as it only provides the value to its children components, so under the Provider.
  if (context === undefined) throw new Error('PostContext was used outside of the PostProvider')
  return context;
}

// export {PostContext,PostProvider};
export {PostProvider,usePosts}