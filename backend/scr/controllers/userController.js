import userModel from "../models/userSchema"

export async function updateProfile(req, res) {
    try {
        // update profile
        // 1- authentication check
        const {userId, bio, profilePicture } = req.body

        if(!userId){
            return res.status(400).json({
                message : "userId required"
            })
        }
        // 2- find user in db





    } catch (error) {
        
    }
}

export async function getProfile(req, res) {
    try {
        const {userId} = req.params

        if(!userId){
            return res.status(400).json({
                message : "userId required"
            })
        }

        const user = userModel.findById(userId)  
        
        // find -  find in general and store in array and return
        // findById -  userModel.findById(userId) - return which matches with this userId 
        // findOne - userModel.findOne({ _id : userId})     -> find and match _id with userId 

        if(!user){
            return res.status(404).json({
                message : "user not found!"
            })
        }

        return res.status(200).json({
            firstName : user.firstName,
            lastname : user.lastName,
            user : user.select({})
        })

        {/***
            
            return res.status(200).json({
                user : user.Select("-password -lastName")
            })

            */}


    } catch (error) {
        
    }
}



// type of mongoose id - object id 
/// check type of mongoose id - mongoose.type.objectId
// data type of document - BSON



/// XSS AND MITM ATTACK - httpOnly can secure these both attack