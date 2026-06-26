const db = require("../config/db");


// GET all students

exports.getStudents = async (req,res)=>{

    try{

        const result = await db.query(
            "SELECT * FROM students"
        );

        res.json(result.rows);

    }catch(error){

        res.status(500).json({
            message:error.message
        });

    }

};



// CREATE student

exports.addStudent = async(req,res)=>{

    try{

        const {name,course}=req.body;


        const result = await db.query(

            "INSERT INTO students(name,course) VALUES($1,$2) RETURNING *",

            [name,course]

        );


        res.status(201).json({

            message:"Student added successfully",
            student:result.rows[0]

        });


    }catch(error){

        res.status(500).json({
            message:error.message
        });

    }

};
// UPDATE student

exports.updateStudent = async (req, res) => {

    try {

        const id = req.params.id;

        const { name, course } = req.body;


        const result = await db.query(

            "UPDATE students SET name=$1, course=$2 WHERE id=$3 RETURNING *",

            [name, course, id]

        );


        res.json({

            message: "Student updated successfully",

            student: result.rows[0]

        });


    } catch(error) {

        res.status(500).json({

            message: error.message

        });

    }

};



// DELETE student

exports.deleteStudent = async (req,res)=>{

    try{

        const id = req.params.id;


        await db.query(

            "DELETE FROM students WHERE id=$1",

            [id]

        );


        res.json({

            message:"Student deleted successfully"

        });


    }catch(error){

        res.status(500).json({

            message:error.message

        });

    }

};