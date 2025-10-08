const { Upload, Evaluate} = require ("../models");
const { processEvaluationJob } = require("../worker/evaluate");

class Controller {
    static async evaluate(req,res){
        try {
            const {jobTitle, cvId, projectId} = req.body;

            const findCvId = await Upload.findOne({where:{id:cvId, fieldName:"cv"}});
            if (!findCvId){
                return res.status(404).json({message: `CV not found`})
            }

            const findProjectId = await Upload.findOne({where:{id:projectId, fieldName:"project"}});
            if (!findProjectId){
                return res.status(404).json({message: `Project not found`})
            }

            const evaluate = await Evaluate.create({jobTitle, cvId, projectId})

            res.status(201).json({message: `id: ${evaluate.id} , status: ${evaluate.status}`});
            
            processEvaluationJob(evaluate.id)
        } catch (error) {
            res.status(500).json({ error: "Internal server error" });
        }
    }
}

module.exports = Controller