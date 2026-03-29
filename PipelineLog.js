exports.addPipelineLog = async (req, res) => {
  try {
    const { commitId, developer, buildStatus, testStatus, deployStatus, artifactHash } = req.body;

    if (!commitId || !developer || !buildStatus || !testStatus || !deployStatus || !artifactHash) {
      return res.status(400).json({ error: "All fields required" });
    }

    const newLog = new PipelineLog({
      commitId,
      developer,
      buildStatus,
      testStatus,
      deployStatus,
      artifactHash,
      timestamp: new Date().toLocaleString()
    });

    await newLog.save();

    res.json({
      success: true,
      message: "Saved successfully"
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({ error: error.message });
  }
};