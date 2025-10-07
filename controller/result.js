const {Evaluate} = require ("../models")

class Controller {
    static async result(req,res){
        try {
            const {id} = req.params;

            const findJobId = await Evaluate.findByPk(id);
            if (!findJobId){
                return res.status(404).json({message: `Job not found`})
            }
            findJobId.status == "completed" ?
            res.status(200).json({message: 
                `id: ${findJobId.id}, 
                status: ${findJobId.status},
                result: {
                    cv_match_rate: ${findJobId.cv_match_rate},
                    cv_feedback: ${findJobId.cv_feedback},
                    project_score: ${findJobId.project_score},
                    project_feedback: ${findJobId.project_feedback},
                    overall_summary: ${findJobId_summary}
            }`}) : 
            res.status(200).json({message: `id: ${findJobId.id} , status: ${findJobId.status}`});
        } catch (error) {
            res.status(500).json({ error: "Internal server error" });
        }
    }
}

module.exports = Controller