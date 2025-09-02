import express from "express";
import connectionPool from "./utils/db.mjs";

const app = express();
const port = 4001;
app.use(express.json());

// Read

app.get("/assignments", async (req, res) => {
  try {
    const results = await connectionPool.query(`select * from assignments`);
    res.status(200).json({ data: results.rows });
  } catch (error) {
    res
      .status(500)
      .json({
        message: "Server could not read assignment because database connection",
      });
    console.log(error);
  }
});

// ReadByID

app.get("/assignments/:assignmentId", async (req, res) => {
  const { assignmentId } = req.params;
  try {
    const results = await connectionPool.query(
      `select * from assignments where assignment_id = $1`,
      [assignmentId]
    );
    if (!results.rows[0]) {
      return res
        .status(404)
        .json({ message: "Server could not find a requested assignment" });
    }
    res.status(200).json({ data: results.rows[0] });
  } catch (error) {
    res
      .status(500)
      .json({
        message: "Server could not read assignment because database connection",
      });
    console.log(error);
  }
});


// Update

app.put("/assignments/:assignmentId", async (req, res) => {
  const { assignmentId } = req.params;
  const updateAssignment = { ...req.body, updated_at: new Date() };
  try {
    const results = await connectionPool.query(
      `update assignments 
      set title = $2,
      content = $3,
      category = $4,
      length = $5,
      user_id = $6,
      status = $7,
      updated_at = $8
      where assignment_id = $1`,
      [
        assignmentId,
        updateAssignment.title,
        updateAssignment.content,
        updateAssignment.category,
        updateAssignment.length,
        updateAssignment.user_id,
        updateAssignment.status,
        updateAssignment.updated_at,
      ]
    );
    if (results.rowCount === 0) {
      return res
        .status(404)
        .json({ message: "Server could not find a requested assignment" });
    }
    res.status(200).json({ message: "Updated assignment sucessfully" });
  } catch (error) {
    res
      .status(500)
      .json({
        message:
          "Server could not update assignment because database connection",
      });
    console.log(error);
  }
});

// Delete

app.delete("/assignments/:assignmentId", async (req, res) => {
  const { assignmentId } = req.params;
  try {
    const results = await connectionPool.query(
      `delete from assignments where assignment_id = $1`,
      [assignmentId]
    );
    if (!results.rows[0]) {
      return res
        .status(404)
        .json({ message: "Server could not find a requested assignment to delete" });
    }
    res.status(200).json({ message : "Deleted assignment sucessfully" });
  } catch (error) {
    res
      .status(500)
      .json({
        message: "Server could not delete assignment because database connection",
      });
    console.log(error);
  }
});


//App Test

app.listen(port, () => {
  console.log(`Server is running at ${port}`);
});
