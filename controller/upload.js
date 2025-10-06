const fs = require("fs");
const {Upload} = require("./../models")

class Controller {
     static async upload(req,res){
        try {
            if (!req.files) {
            return res.status(400).json({ error: "No files uploaded" });
            }

            const fileGroups = {};

            // ambil semua field yang ada di req.files
            for (const field in req.files) {
                fileGroups[field] = req.files[field].map(file => {
                    const info = {
                        originalName: file.originalname,
                        mimeType: file.mimetype,
                        size: file.size,
                        path: file.path,
                        field: field
                    };
                    // simpan log tiap file
                    fs.appendFile("uploads/log.txt", JSON.stringify(info) + "\n", (err) => {
                        if (err) console.error("Failed to write log:", err);
                    });
                    return info;
                });
            }
                res.json({
                message: "CV and project upload successful!",
                cv: fileGroups.cv[0],
                project:fileGroups.project[0]
            });

            const uploadCV = await Upload.create({
                originalName: fileGroups.cv[0].originalName,
                mimeType: fileGroups.cv[0].mimeType,
                size: fileGroups.cv[0].size,
                path: fileGroups.cv[0].path,
                fieldName: fileGroups.cv[0].field
            })
            const uploadProject = await Upload.create({
                originalName: fileGroups.project[0].originalName,
                mimeType: fileGroups.project[0].mimeType,
                size: fileGroups.project[0].size,
                path: fileGroups.project[0].path,
                fieldName: fileGroups.project[0].field
            })
            
        } catch (err) {
            res.status(500).json({ error: "Internal server error" });
        }
    };
}

module.exports = Controller