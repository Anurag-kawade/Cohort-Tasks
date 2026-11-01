import dotenv from "dotenv";
dotenv.config();   //import ke sath ye dikat hai (.env) jaha per dotenv.config() call kiya hai wahi per hum ise use kr sakhte hai 

// function handleError(err, req, res, next) {
//   res.status(500).json({
//     message: err.message,
//   });
// }

// =>  custom error status

// function handleError(err, req, res, next) {
//   res.status(err.status).json({
//     message: err.message,
//   });
// }

// agar aap batana chahte ho ki error exactly aya kaha ? then use
// stack : err.stack
// function handleError(err, req, res, next) {
//   res.status(err.status).json({
//     message: err.message,
//     stack: err.stack, //stack developer ke kam ka hai , batata hai ki error kaha aya hai
//     // production per hum stack nahi bhejte , confidential information like file structure,konse line per kya likha hai leak ho sakta hai error ane per , so we dont use stack in production
//     // so we will use .env -> see code downward
//   });
// }

function handleError(err, req, res, next) {
  const response = {
    message: err.message,
  };

  if (process.env.NODE_ENVIRONMENT === "development") {
    response.stack = err.stack;
  }

  res.status(err.status).json(response);
}

export default handleError;

// joh aapke error handling middleware hote hai usme 4 parameter pass hote hai



