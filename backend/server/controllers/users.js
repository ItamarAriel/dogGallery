import { User } from "../models/users"

async function add(userName) {
        const newUserName = new User(userName);
        await newUserName.save()
        return newUserName
    }


async function  editavatar(userName,avatar){
    const existing = await User.findOneAndUpdate(
        {username: userName}, {avatar}, {returnDocument: "after", runValidators: true})
    if (!existing){
        return ('Username does not exist')
    }
    else{
        return existing
    }   
}

async function reedAll(){
    const allUsers = await User.find()
    return allUsers    
}

async function reed(userName) {
    const user = await User.findOne({username: userName})
    return user
}

export{
    add,
    editavatar,
    reedAll,
    reed
}