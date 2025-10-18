import './App.css';
// import Header from "./Header";
// import Box from "./Box";
// import ButtonsContainer from './ButtonsContainer';
// import UserForm from "./UserForm";
import LoanForm from './LoanForm'; 
import Calculator from "./Calc"



// let show = true;
function App() {
return (

  <div style={{marginTop: "250px"}}>
<LoanForm />
<Calculator />
  </div>


//   let boxes = [
// {
//   id: 1,
//   name: "Ahmed",
//   paragraph: "my name is Ahmed"
// },
// {
//   id: 2,
//   name: "Ali",
//   paragraph: "my name is Ali"
// },
// {
//   id: 3,
//   name: "Mohamed",
//   paragraph: "my name is Mohamed"
// }
//   ];
//   let myBoxes = boxes.map((box) => {
// return(
//   <Box key={box.id} name={box.name} paragraph={box.paragraph}/>
// )
//   })


  


//   let tasks = [
//   {id:1, title:"Homework"},
//   {id:2, title:"School"},
//   {id:3, title:"Studying"},
//   {id:4, title:"anything"}
//   ]
//  let myTasksList = tasks.map((task) => {
// return (
// <li key={task.id}>{task.title}</li>
// )
//   })

  
//   return (
//     <div className="App">

//       <Header/>
//       <div className={"all"}>
//         <div className={"boxes"}>
//             {myBoxes}
//         </div>
//             <ShowBtns/>
//       </div>
// <div>
//   <ul>
//     {myTasksList}
//   </ul>
// <UserForm />
// </div>
//     </div>
//   );
// }
// function ShowBtns() {
//   return (

//     show === true ?<ButtonsContainer/>:null
//   )


   
 )
}

export default App;
