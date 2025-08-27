import express from "express";
import connectionPool from "./utills/db.mjs";

const app = express();
const port = 4001;

app.use(express.json();)

app.get("/test", (req, res) => {
  return res.json("Server API is working 🚀");
});

app.get("/assignments", async (req, res) => {
  try {
    let results = await connectionPool.query("SELECT * FROM assignments");

    return res.status(200).json({
      data: results.rows,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Server could not read assignment because database connection",
    });
  }
});

app.get("/assignments/:assignmentId", async (req, res) => {
  const assignmentsIdFromClient = req.params.assignmentId
  
  try {
    const results = await connectionPool.query(`select * from where assignment_Id = $1`,
    [assignmentsIdFromClient]
  );

  if (!results.row[0]) {
    return res.status(404).json ({
      message: `Server could not find a requested assignment
      (assignment_Id: ${assignmentsIdFromClient})`
    });
  }
  return res.status(200).json({
        data: results.rows[0],
    });
  } catch (error) {
    return res.status(500).json({
      message: "Server could not read assignment because database connection",
    });
  }
});

app.put("/assignments/:assignmentId", async (req, res) => {
  const assignmentsIdFromClient = req.params.assignmentId
  const updateAssignment = {...req.body, updated_at: new Date()};

  try {
    const results = await connectionPool.query(
    `
      update assignments
      set title = $2,
                content = $3,
                category = $4,
                updated_at = $5
            where post_id = $1
        `,
        [
            assignmentsIdFromClient,
            updatedPost.title,
            updatedPost.content,
            updatedPost.category,
            updatedPost.updated_at,
        ]
    )
  if (!results.row[0]) {
    return res.status(404).json ({
      message: `message": "Server could not find a requested assignment to update
      (assignment_Id: ${assignmentsIdFromClient})`
    });
  }
  return res.status(200).json({
        data: results.rows[0],
    });
  } catch (error) {
    return res.status(500).json({
      message: "Server could not read assignment because database connection",
    });
  }
});

app.delete("/assignments/:assignmentId", async (req, res) => {
  const assignmentsIdFromClient = req.params.assignmentId
  try {
    const results = await connectionPool.query(
    `delete from posts
        where post_id = $1`,
        [assignmentsIdFromClient]
    );
    if (!results.rows[0]) {
      return res.status(404).json({
        message: `Server could not find a requested assignment to delete (assignment_Id: ${assignmentsIdFromClient})`,
      });
    }

    return res.status(200).json({
      message: "Delete post successfully",
      data: results.rows[0],
    });
  } catch (error) {
    console.error("Error deleting assignment:", error);
    return res.status(500).json({
      message: "Server could not delete assignment because database connection",
    });
  }
  
})

app.listen(port, () => {
  console.log(`Server is running at ${port}`);
});
