import counter from './counter';
import Counter from './counter';
import Users from './user';
import './App.css'
import { Suspense } from 'react';
import Friends from './friends';
import Posts from './Posts';
const fetchUsers = fetch('https://jsonplaceholder.typicode.com/users')
.then(res => res.json());

const fetchFriends = async() => {
  const res = await fetch('https://jsonplaceholder.typicode.com/users');
return res.json();
}

const fetchPosts = async() => {
  const res = await fetch('https://jsonplaceholder.typicode.com/posts')
  return res.json();
}

function App() {
         const friendsPromise = fetchFriends();
        const postsPromise = fetchPosts();   


       function handleClick() {
        alert('I am clicked')
       }
       function handleClick3(){
        alert('Clicked 3')
       }
       const handleClick5 = (num) => {
        const newNum = num + 5 ;
        alert(newNum); }
  return ( 
     <>
          <h3>Vite  React</h3>

          <Suspense fallback={<h4>Posts are coming....... </h4>}>
          <Posts postsPromise={postsPromise}></Posts>
          </Suspense>
            
         <Suspense fallback={<h3>Loading...</h3>}>
          <Users fetchUsers = {fetchUsers}></Users>
         </Suspense>

           <Suspense fallback={<h3> Friends are coming for treat...</h3>}>
             <Friends friendsPromise={friendsPromise}> 
              </Friends> 
           </Suspense>
          <Counter> </Counter>


          <button onClick={handleClick} > Click Me1</button> 
          <button onClick={function handleClick2(){
            alert('I am clicked 2')
          }}>Click Me2</button> 
          <button onClick={handleClick3}>Click Me3</button> 
          <button onclick={()=> alert('clicked 4')}>Click Me4</button> 
          <button onClick={() => handleClick5(10)}>Click Me5</button> 

     </>
  )
}

export default App 

