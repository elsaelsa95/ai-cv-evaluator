const {Evaluate} = require("../models")

async function processEvaluationJob(jobId) {
  try {
    await new Promise((resolve) => setTimeout(resolve, 10000));

    const findJob = await Evaluate.findByPk(jobId)
    if (!findJob){
        return res.status(404).json({message: `Job not found`})
    }

    await findJob.update({ status: "processing" });

    // --- simulasi AI evaluation ---
    await new Promise((resolve) => setTimeout(resolve, 10000)); 

    const result = {
        cvMatchRate: 0.82,
        cvFeedback: "Strong technical background, but limited leadership exposure.",
        projectScore: 4.3,
        projectFeedback: "Good modular code and documentation.",
        overallSummary: "Candidate fits well for senior backend role."
    };

    await findJob.update({status: "complete", ...result })

  } catch (err) {
    return (err)
  }
};

module.exports = {processEvaluationJob}