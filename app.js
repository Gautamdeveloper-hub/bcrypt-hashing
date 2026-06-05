

//bcryptjs and argon2
// bcrypt only allows  72 lenth charcter only
import bcrypt from "bcryptjs"

const hashPassword  = async (password) =>{
  return bcrypt.hash(password, 12);
}

const password = Array.from({length:70}).fill("*").join("")


console.log(password);



import bcrypt from "bcryptjs"




const password = Array.from({length:50}).fill("*").join("")
const password32 = Array.from({length:60}).fill("*").join("")


const passwordHash = await bcrypt.hash(password, 10);

const compare = await bcrypt.compare(password32, passwordHash);

console.log(compare);