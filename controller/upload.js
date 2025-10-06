const fs = require("fs");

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
                files: fileGroups,
            });
        } catch (err) {
            res.status(500).json({ error: "Internal server error" });
        }
    };
}

module.exports = Controller