const express = require("express");
const router = express.Router();
const fetchuser = require("../middleware/fetchuser");
const Note = require("../models/Note");
const { body, validationResult } = require("express-validator");
// ___________________________________________-----ROUTE 1----________________________________________________________
// getting all the notes using GET : "api/notes/fetchallnotes" .login required.

router.get("/fetchallnotes", fetchuser, async (req, res) => {
  try {
    const note = await Note.find({ user: req.user.id });
    res.json(note);
  } catch (err) {
    return res.status(500).json({ error: "internal server error" });
  }
});

// ___________________________________________-----ROUTE 2----________________________________________________________
// adding the  note using POST  : "api/notes/addnote" .login required.

router.post( "/addnote",fetchuser,
  [
    body("title", "Enter a valid title").isLength({ min: 3 }),
    body("description","Description must be atleast 5 characters long" ).isLength({ min: 5 }),
  ],
  async (req, res) => {
    try {
      const { title, description, tag } = req.body;

      // if there are errors in validation , this return bad request and the errors
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          errors: errors.array(),
        });
      }
      const note = new Note({
        title,
        description,
        tag,
        user: req.user.id,
      });
      const savednote = await note.save();
      res.json({ savednote });
    } catch (err) {
      return res.status(500).json({ error: "internal server error" });
    }
  }
);


// ___________________________________________-----ROUTE 3----________________________________________________________
// updating  the existing   note using PUT  : "api/notes/updatenote" .login required.


router.put( "/updatenote/:id",fetchuser,async (req, res) => {
  try{
    const { title , description , tag  } = req.body
    // creating new note to update as given feilds :
    const newNote = {}
    if(title){
        newNote.title = title
    }
    if(description){
        newNote.description = description
    }
    if(tag){
        newNote.tag = tag
    }

    // finding the note to update  and update it :
    let note = await Note.findById(req.params.id) ;
    if(!note){
        return res.status(404).send("Not Found")
    }
    if(note.user.toString() !== req.user.id){
        return res.status(401).send("Not Allowed")
    }
    //Now finded  we are updating  it :

    note = await Note.findByIdAndUpdate( req.params.id , {$set : newNote} , {new:true})
    res.json({note})


    } catch (err) {
      return res.status(500).json({ error: "internal server error" });
    } 
  }
    
)


// ___________________________________________-----ROUTE 4----________________________________________________________
// deleting  the existing   note using DELETE  : "api/notes/deletenote" .login required.

router.delete( "/deletenote/:id",fetchuser,async (req, res) => {
  try{
     // finding the note to delete and delete it :
    let note = await Note.findById(req.params.id) ;
    if(!note){
        return res.status(404).send("Not Found")
    }
    // allow deletion if user own this note :
    if(note.user.toString() !== req.user.id){
        return res.status(401).send("Not Allowed")
    }
    //Now finded  we are updating  it :

    note = await Note.findByIdAndDelete( req.params.id)
    res.json({ success : "Note has been deleted" , note : note})

  }catch (err) {
      return res.status(500).json({ error: "internal server error" });
    }

    }  
)


module.exports = router;
