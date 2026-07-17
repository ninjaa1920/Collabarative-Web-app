import jwt from "jsonwebtoken";
const authMiddleware=(req,res,next)=>{
    try{
        const authHeader=req.headers.authorization;
        if(!authHeader){
            return res.status(401).json({
                message:"Token not found",
            });
        }
        const token=authHeader.split(" ")[1];
        const decoded=jwt.verify(
            token,
            process.env.JWT_SECRET
        );
        req.user=decoded;
        next();
    }catch(error){
        return res.status(401).json({
            message:"Invalid token",
        });
    }
};
export default authMiddleware;
//here this jwt.verify checks if the token generated is same as the jwt secert one ,if yes then it gives the user dAata ,thats why we are storing in req.user//