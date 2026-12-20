export default function App()
{
    return <div>
        This is react recap session
    </div>
}

// function Home() {
//   const [fruits, setFruits] = useState([
//     { id: 1, name: "Apple", stock: 10, color: "red" },
//     { id: 2, name: "Orange", stock: 20, color: "orange" }
//   ]);

//   const deleteFruit = (idToRemove) => {
//     // State Update
//     setFruits(fruits.filter((fruit) => fruit.id !== idToRemove));
//   };

//   return (
//     <>
//       {fruits.map((fruit) => (
//         <div style={{ padding: "10px" }} key={fruit.id}>
//           <button
//             style={{ color: fruit.color }}
//             onClick={() => console.log(fruit.stock)}
//           >
//             {fruit.name}
//           </button>

//           <input type="text" placeholder={`Note for ${fruit.name}`} />

//           <button onClick={() => deleteFruit(fruit.id)}>Delete</button>
//         </div>
//       ))}
//     </>
//   );
// }

// export default Home;


// function Home() {
//     let furits = [
//         {name: "Apple", stock: 10, color: "red"},
//         {name: "Orange", stock: 20, color: "orange"}
//     ]
//   return <>
// {
//     furits.map((furitObject)=>{
//         return <>
//         <span style={{color:furitObject.color, padding:"10px"}}>
//             <button onClick={()=>console.log(furitObject.stock)}>{furitObject.name}</button>
//             </span>
//         </>
//     })
// }
// </>
  
// }

// export default Home