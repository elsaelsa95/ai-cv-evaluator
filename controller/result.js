const {Evaluate} = require ("../models")

class Controller {
    static async result(req,res){
        try {
            const {id} = req.params;

            const findJobId = await Evaluate.findByPk(id);
            if (!findJobId){
                return res.status(404).json({message: `Job not found`})
            }
            findJobId.status == "complete" ?
            res.status(200).json({message: 
            `id: ${findJobId.id}, 
                status: ${findJobId.status},
                result: {
                    cv_match_rate: ${findJobId.cvMatchRate},
                    cv_feedback: ${findJobId.cvFeedback},
                    project_score: ${findJobId.projectScore},
                    project_feedback: ${findJobId.projectFeedback},
                    overall_summary: ${findJobId.overallSummary}
            }`}) : 
            res.status(200).json({message: `id: ${findJobId.id} , status: ${findJobId.status}`});
        } catch (error) {
            res.status(500).json({ error: "Internal server error" });
        }
    }
}

module.exports = Controller