
import { use, useState } from "react";
const Pra=()=>{
const [formdata,setFormdata]=useState({name:"",age:""});
const [tabeldata,setTabledata]=useState([]);
const[edit,setedit]=useState(false);
const[index,setindex]=useState(null)

const addvalue=(e)=>{
const {name ,value}=e.target;
setFormdata({...formdata,[name]:value})


}
const showintabel=()=>{
    if(edit===false){
    setTabledata([...tabeldata,formdata]);
    setFormdata({name:"",age:""});
    }
    else{
        const oldtablevalue=[...tabeldata];
        oldtablevalue[index]=formdata;
        setTabledata(oldtablevalue);
        setindex(null);
        setedit(false);
        setFormdata({name:"",age:""});
    }
}

const deleterow=(ind)=>{
    const filterdata=tabeldata.filter((_,i)=>i!==ind);
    setTabledata(filterdata);
}

const editrow=(ind)=>{
    setedit(true)
    setindex(ind)
    setFormdata(tabeldata[ind]);

}
const deletemultiple=()=>{
    
}
    return(
        <div>

            <input type="text" placeholder="name" name="name" onChange={(e) => addvalue(e)} value={formdata.name}/>
            <input type="number" placeholder="age" name="age" onChange={(e) => addvalue(e)} value={formdata.age}/>
             <button onClick={showintabel}>{edit?"update":"Save"}</button>

             <div>
              <table border="1" style={{ marginTop: "20px" }}>
                  <thead>
                    <tr>
                        <th>name</th>
                        <th>age</th>
                        <th>action</th>
                    </tr>
                  </thead>
                  <tbody>
                  {tabeldata.map((data,ind)=>(
                    <tr key={ind}>
                        <td>{data.name}</td>
                        <td>{data.age}</td>
                      <td> <button onClick={() => deleterow(ind)}>delete</button></td>
                     <td><button onClick={()=>editrow(ind)}>edit</button></td>
                    </tr>
                  ))}
                  </tbody>

                </table>
                <button onClick={()=>deletemultiple()}>delete</button>
             </div>
        </div>
    )
}
export default Pra;