const express = require("express");
const router = express.Router();
const pipelineController = require("../controllers/pipelineController");

router.post("/addLog", pipelineController.addPipelineLog);
router.get("/getLogs", pipelineController.getPipelineLogs);

router.get("/search/:commitID", pipelineController.searchByCommitID);
router.post("/verify", pipelineController.verifyHash);

// PDF REPORT
router.get("/report/pdf", pipelineController.generatePDFReport);



module.exports = router;
