import multer from "multer";
const storage=multer.diskStorage({
    destination:(req,file,cb)=>{
        cb(null,"uploads/");
    },
    filename:(req,file,cb)=>{ //this means that the file which will be uploaded will be stored in my local disk inside the destination in upload with the filename as given below,date.now() overwrites if there is a new version of same file present//
        cb(null,Date.now()+"-"+file.originalname);
    },
});
const upload=multer({
    storage:storage,
});
export default upload;
