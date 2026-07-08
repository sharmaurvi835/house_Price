import { useState } from 'react';
function Form(){
    const [formData, setFormData] = useState({
    location:"",
    bhk:"",
    area:"",
    bathrooms:""
  });

//   handle submit
    const handlesubmit= async (event)=>{
    event.preventDefault();
    console.log("sending data",formData);
    try{
        const res= await fetch("https://jsonplaceholder.typicode.com/posts",{
        method:"POST",
        headers:{
            "Content-Type":"application/json"
                },
        body: JSON.stringify(formData)
        });
    const data =await res.json();
    console.log(data);

    }
   catch(error){
    console.log(error);
    }

    };
    // Handle Change
    const handlechange =(event)=> {
       
        console.log(event.target.value);
        const name=event.target.name;
        const value=event.target.value;
        setFormData({...formData,[name]:value});
        console.log(formData);
    }
    return ( 
        <div><form onSubmit={handlesubmit}>
        <label>location</label>
        <input type="text"
         name="location" 
         placeholder="1st block" 
         onChange={handlechange}>
         </input>
        <label>bhk</label>
        <input type="number" 
        name="bhk" 
        onChange={handlechange}>
        </input>
        <label>area</label>
        <input type="number" 
        name="area" 
        onChange={handlechange} >
        </input>
        <label>bathrooms</label>
        <input type="number" name="bathrooms" onChange={handlechange} ></input>
        <button type="submit" >estimate price</button>
        </form>
        </div>
        );
           
        }
        export default Form; 
          

            