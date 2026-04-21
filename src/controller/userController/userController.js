import User from "../../models/authModel.js";
//import upload from "../../services/uploadFiles.js";
export const editUser=async(req,res)=>{
try{
    const userId=req.user.id;
    console.log("USERID---",userId)
    console.log("body--",req.body);
    console.log("file---",req.file)
    // const{name,email,password,profile}=req.body;
    // console.log("DATA FRPM POSTMAN:",req.body);

    // const updateUser=await User.findByIdAndUpdate(
    //     userId,
    //     {
    //         name,
    //         email,
    //         password,
    //         "profile.address": profile?.address||"",
    //          "profile.photo": profile?.photo||""
    //     },{
    //         new:true, //this will return updated user
    //         runValidators:true //make sure monogodb validation is true
    //     }
    // )
   const user=await User.findById(userId);
   if(!user){
    return res.status(404).json({message:"user not found"}); //404-->Resources doesn't exist

   }
   console.log("USER---",user)

//    if(name){
//     user.name=name;
//    }
//    if(email){
//     user.email=email;
//    }
//    if(password){
//     user.password=password; //passwordbecome hash becoz module level of hashing is applied.
//    }
       user.name=req.body.name??user.name; //null collision--agr name undefined/null hai toh use user.name (old value) --only works for undefined or null not for",0,falsey values
         user.email=req.body.email??user.email; //optional chaining is safely accessed properites, profile?.name--if name nh hai to return undeined no crash
      //user.password=password??r.password;

   // Update nested profile fields
      if(req.body.address){
      user.profile.address =  req.body.address;
      //user.profile.photo=profile.photo??user.profile.photo;
      }



    // Update profile photo if uploaded
    //  if (req.file) {
    //   console.log("req.file",req.file)
       
    //    user.profile.photo = req.file.path??"";// req.file.path contains uploaded file path
    // }
    if (req.file) {
      user.profile.photo = `/uploads/${req.file.filename}`;
    }


    await user.save();
    res.status(200).json({message:"Profile photo updated sucessfully",
        user:{
            name:user.name,
            email:user.email,
            password:user.password,
            profile:user.profile

        }
    }) //200->successfull

    

}catch(err){
    console.log("ERROR:",err);
    return res.status(500).json({message:"Server error",Error:err.name})
}
}