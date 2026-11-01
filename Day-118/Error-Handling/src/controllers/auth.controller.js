// export async function registerUser(req, res, next) {
//   // yaha per bhi next parameter hota hai , humne custom nahi create kiya , ya hota hai bas hume kabhi jarurat nahi padi , isliye kabhi use nahi kiya
//   try {
//     throw new Error("encounter an error while registering a new user"); //ye humne custom error create kiya hai to understand
//   } catch (err) {
//     next(err);
//   }
// }

// express mai in-built error handler hota hai joh agar kisi error ko encounter krta hai toh use handle krta hai , server ko band nahi hone deta

// express ke in built error handler ka kam hai ki server ko bacha tha hai crash hone se

// export async function registerUser(req, res) {
//   throw new Error("encounter an error while registering a new user"); //ye humne custom error create kiya hai to understand
// }

// lekin is in-built error handler mai ek problem hai , wo jo response deta hai wo ek html format mai deta hai , we are expecting it in json format

// agar ye controller(register api) sucess hota toh response jata json format mai
// {
//     message : "user regsitered successfully.",
//     user : {
//            id : 1,
//            username : xyz_abc
//            email    : xyz@gmail.com
//     }
// }

// lekin problem ye hua ki is mai error agaya aur iska response html format mai aaraha hai

// matlab repsonse ka type hi change hogaya

// so we created a error handling middleware
// like this -> 


// export async function registerUser(req, res, next) {
//   // yaha per bhi next parameter hota hai , humne custom nahi create kiya , ya hota hai bas hume kabhi jarurat nahi padi , isliye kabhi use nahi kiya
//   try {
//     throw new Error("encounter an error while registering a new user"); //ye humne custom error create kiya hai to understand
//   } catch (err) {
//     next(err);
//   }
// }


// now we will get an error msg in json format (a standard,professional,industry-level usage)

// error message ka format humesha json format mai hona chaiye , kabhi bhi html format mai nahi hona chaiye





// =>  custom error status

// export  function registerUser(req,res,next){
//     try {
//         throw new Error("password is too weak."); 
//     }catch(err){
//         err.status = 400
//         next(err)
//     }
// }




export  function registerUser(req,res,next){
    try {
        throw new Error("User already exists with same email."); 
    }catch(err){
        err.status = 409
        next(err)
    }
}