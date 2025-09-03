import NoteContext from "./NotesContext";
import { useState } from "react";

const NoteState = (props)=>{
  const host = "http://localhost:5000"

    const notesInitial = []
      const [notes, setNotes] = useState(notesInitial)

      // fetch all Notes
      const getNotes = async()=>{
        //  API Call
       
        const response = await fetch( `${host}/api/notes/fetchallnotes` , {
          method : "GET" , 
          headers : {
              'content-type' : 'application/json' , 
              "auth-token"   : localStorage.getItem('token')
          }
        });

       const json = await response.json()

       setNotes(json)
      }





      // Add a Note
      const addNote = async (title, description, tag)=>{
        //  API Call
       
        const response = await fetch( `${host}/api/notes/addnote` , {
          method : "POST" , 
          headers : {
              'content-type' : 'application/json' , 
              "auth-token"   : localStorage.getItem('token')
          },
          body : JSON.stringify({title , description , tag})
        });
        const note = await response.json();
        setNotes(notes.concat(note)) 
      }

      // Delete a Note
      const deleteNote = async(id)=>{
        //  API Call
        const response = await fetch ( `${host}/api/notes/deletenote/${id}` , {
          method : "DELETE" , 
          headers : {
              'content-type' : 'application/json' , 
              "auth-token"   : localStorage.getItem('token')
          }
        });
        const newNotes =  notes.filter( (note)=> note._id !== id);
        setNotes(newNotes)
        props.showAlert("Deleted Successfully" , "success");
      }

      // Edit a Note
      const editNote = async (id , title , description , tag)=>{
        //Api call
        
        const response = await fetch ( `${host}/api/notes/updatenote/${id}` , {
          method : "PUT" , 
          headers : {
              'content-type' : 'application/json' , 
              "auth-token"   : localStorage.getItem('token')
          },
          body : JSON.stringify({title , description , tag})
        });
        const newNotes = JSON.parse(JSON.stringify(notes))
        // edit logic in client
        for (let index = 0; index < newNotes.length; index++) {
          const element = newNotes[index];
          if(element._id === id ){
            newNotes[index].title = title, 
            newNotes[index].description = description , 
            newNotes[index].tag = tag
            break ;
          }
        }
         setNotes(newNotes)
      }
    
    return (
        <NoteContext.Provider value={{ notes ,getNotes , addNote,deleteNote, editNote }}>
            {props.children}
        </NoteContext.Provider>
    )
}

export default NoteState;