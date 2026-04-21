
import fs from "fs";
import multer from "multer";
import path from 'path';
import { fileURLToPath } from 'url';


//const uploadPath = path.join(__dirname, "../uploads/images");
const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

const uploadPath = path.join(dirname, "../uploads/photos");
const obj={
  "image/jpeg":"uploads/photos",
  "image/png":"uploads/photos",
  "image/jpg":"uploads/photos",
 

};
const storage=multer.diskStorage({
  destination:function(req,file,cb){
    let folder=obj[file.mimetype];
     if (!folder) {
      return cb(new Error("Unsupported file type"), false);
    }


    if(!fs.existsSync(folder)) fs.mkdirSync(folder,{recursive:true})
     cb(null,folder);
  },
  filename:(req,file,cb)=>{
     const ext = path.extname(file.originalname);
     cb(null,Date.now()+"-"+ext)
   }
  
})

const fileFilter = (req, file, cb) => {
  switch (file.mimetype) {
    case "image/jpeg":
    case "image/jpg":
    case "image/png":
    
      cb(null, true);
      break;

    default:
      cb(new Error("Only JPG, PNG, JPEG  are allowed"), false);
  }
};
const upload = multer({ storage, fileFilter, limits: { fileSize: 5 * 1024 * 1024 } });

export default upload;
